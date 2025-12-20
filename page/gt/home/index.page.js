import * as hmUI from "@zos/ui";
import { log as Logger } from "@zos/utils";
import { openAssetsSync, readSync, closeSync, statAssetsSync } from "@zos/fs";
import { createSysTimer, stopTimer } from "@zos/timer";
import { LAYOUT } from "zosLoader:./index.page.[pf].layout.js";

const logger = Logger.getLogger("train-countdown");

const STATIONS = [
  {
    id: "seta_toMaibara",
    name: "瀬田 → 米原方面",
    file: "data/seta_toMaibara.csv",
  },
  {
    id: "ritto_toKyoto",
    name: "栗東 → 京都方面",
    file: "data/ritto_toKyoto.csv",
  },
];

const SECOND_PER_DAY = 24 * 60 * 60;

function readAssetText(path) {
  try {
    const stat = statAssetsSync({ path });
    if (!stat) return "";
    const fd = openAssetsSync({ path });
    const buffer = new ArrayBuffer(stat.size);
    readSync({ fd, buffer });
    closeSync(fd);
    return String.fromCharCode(...new Uint8Array(buffer));
  } catch (e) {
    logger.error(`readAssetText failed for ${path}`, e);
    return "";
  }
}

function parseSchedule(csvText) {
  const schedule = { weekday: [], holiday: [] };
  if (!csvText) return schedule;
  const lines = csvText.split(/\r?\n/).filter((line) => line.trim().length > 0);
  lines.slice(1).forEach((line) => {
    const [dayTypeRaw, hourRaw, minuteRaw, labelRaw = ""] = line.split(",");
    const dayType = (dayTypeRaw || "").trim().toLowerCase();
    const hour = Number(hourRaw);
    const minute = Number(minuteRaw);
    if (!["weekday", "holiday"].includes(dayType)) return;
    if (Number.isNaN(hour) || Number.isNaN(minute)) return;
    const entry = {
      hour,
      minute,
      label: (labelRaw || "").trim(),
      sec: hour * 3600 + minute * 60,
    };
    schedule[dayType].push(entry);
  });
  schedule.weekday.sort((a, b) => a.sec - b.sec);
  schedule.holiday.sort((a, b) => a.sec - b.sec);
  return schedule;
}

function getDayType(date) {
  const day = date.getDay();
  return day === 0 || day === 6 ? "holiday" : "weekday";
}

function formatCountdown(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(total / 60);
  const secs = total % 60;
  return `${minutes}:${secs.toString().padStart(2, "0")}`;
}

function formatLabel(prefix, entry) {
  if (!entry) return `${prefix}: --:--`;
  const hh = entry.hour.toString().padStart(2, "0");
  const mm = entry.minute.toString().padStart(2, "0");
  const labelPart = entry.label ? ` ${entry.label}` : "";
  return `${prefix}: ${hh}:${mm}${labelPart}`;
}

function computeUpcoming(schedule, nowDate) {
  const nowSeconds =
    nowDate.getHours() * 3600 + nowDate.getMinutes() * 60 + nowDate.getSeconds();
  const todayType = getDayType(nowDate);
  const todayList = schedule[todayType] || [];
  const upcoming = [];

  todayList.forEach((entry) => {
    if (entry.sec >= nowSeconds && upcoming.length < 2) {
      upcoming.push({ entry, targetSec: entry.sec });
    }
  });

  if (upcoming.length < 2) {
    const nextDate = new Date(nowDate.getTime() + SECOND_PER_DAY * 1000);
    const nextType = getDayType(nextDate);
    const nextList = schedule[nextType] || [];
    for (let i = 0; i < nextList.length && upcoming.length < 2; i += 1) {
      const entry = nextList[i];
      upcoming.push({ entry, targetSec: entry.sec + SECOND_PER_DAY });
    }
  }

  return { upcoming, nowSeconds };
}

Page({
  state: {
    currentIndex: 0,
    schedules: {},
    timerId: null,
    widgets: {},
  },

  onInit() {
    logger.debug("page onInit invoked");
  },

  build() {
    logger.debug("page build invoked");
    this.initWidgets();
    this.loadAllSchedules();
    this.updateView();
    this.startTimer();
  },

  onDestroy() {
    logger.debug("page onDestroy invoked");
    if (this.state.timerId !== null) {
      stopTimer(this.state.timerId);
      this.state.timerId = null;
    }
  },

  initWidgets() {
    this.state.widgets.header = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.header,
    });
    this.state.widgets.nextCountdown = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.nextCountdown,
    });
    this.state.widgets.nextLabel = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.nextLabel,
    });
    this.state.widgets.secondCountdown = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.secondCountdown,
    });
    this.state.widgets.secondLabel = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.secondLabel,
    });
    this.state.widgets.toggleButton = hmUI.createWidget(hmUI.widget.BUTTON, {
      ...LAYOUT.toggleButton,
      click_func: () => {
        this.state.currentIndex =
          (this.state.currentIndex + 1) % STATIONS.length;
        this.updateView();
      },
    });
  },

  loadAllSchedules() {
    STATIONS.forEach((station) => {
      if (this.state.schedules[station.id]) return;
      const csvText = readAssetText(station.file);
      this.state.schedules[station.id] = parseSchedule(csvText);
    });
  },

  startTimer() {
    if (this.state.timerId !== null) return;
    this.state.timerId = createSysTimer(true, 1000, () => {
      this.updateView();
    });
  },

  updateView() {
    const station = STATIONS[this.state.currentIndex];
    const schedule = this.state.schedules[station.id];
    if (!schedule) {
      logger.warn(`No schedule loaded for ${station.id}`);
      return;
    }

    const now = new Date();
    const { upcoming, nowSeconds } = computeUpcoming(schedule, now);

    const headerText = station.name;
    this.state.widgets.header.setProperty(hmUI.prop.TEXT, headerText);

    const toggleText =
      STATIONS[(this.state.currentIndex + 1) % STATIONS.length].name;
    this.state.widgets.toggleButton.setProperty(hmUI.prop.TEXT, toggleText);

    if (upcoming.length === 0) {
      this.state.widgets.nextCountdown.setProperty(hmUI.prop.TEXT, "--:--");
      this.state.widgets.nextLabel.setProperty(
        hmUI.prop.TEXT,
        "次発: ダイヤなし"
      );
      this.state.widgets.secondCountdown.setProperty(hmUI.prop.TEXT, "--:--");
      this.state.widgets.secondLabel.setProperty(
        hmUI.prop.TEXT,
        "次々発: ダイヤなし"
      );
      return;
    }

    const first = upcoming[0];
    const firstCountdown = formatCountdown(first.targetSec - nowSeconds);
    this.state.widgets.nextCountdown.setProperty(
      hmUI.prop.TEXT,
      firstCountdown
    );
    this.state.widgets.nextLabel.setProperty(
      hmUI.prop.TEXT,
      formatLabel("次発", first.entry)
    );

    if (upcoming.length > 1) {
      const second = upcoming[1];
      const secondCountdown = formatCountdown(second.targetSec - nowSeconds);
      this.state.widgets.secondCountdown.setProperty(
        hmUI.prop.TEXT,
        secondCountdown
      );
      this.state.widgets.secondLabel.setProperty(
        hmUI.prop.TEXT,
        formatLabel("次々発", second.entry)
      );
    } else {
      this.state.widgets.secondCountdown.setProperty(
        hmUI.prop.TEXT,
        "--:--"
      );
      this.state.widgets.secondLabel.setProperty(
        hmUI.prop.TEXT,
        "次々発: ダイヤなし"
      );
    }
  },
});
