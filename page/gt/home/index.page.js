import * as hmUI from "@zos/ui";
import { log as Logger, px } from "@zos/utils";
import { openAssetsSync, readSync, closeSync, statAssetsSync } from "@zos/fs";
import { createTimer, createSysTimer, stopTimer } from "@zos/timer";
import { LAYOUT } from "zosLoader:./index.page.[pf].layout.js";

const logger = Logger.getLogger("train-countdown");
const BORDER_GREEN = 0x2ecc71;
const BORDER_RED = 0xe74c3c;
const BORDER_IDLE = 0x3a3a3a;
const BORDER_GREEN_SUB = 0x1f8a4c;
const BORDER_RED_SUB = 0x9e3c2f;
const BORDER_IDLE_SUB = 0x2a2a2a;
const COUNTDOWN_INNER_PADDING = px(8);
const COUNTDOWN_GAP_MIN_UNIT = px(2);
const COUNTDOWN_GAP_UNIT_SEC = px(6);
const MIN_FONT_SIZE = px(20);
const TEXT_BOUNDS_PAD = px(16);
const TEXT_OVERHANG_PAD = px(8);

const STATIONS = [
  {
    id: "seta_toMaibara",
    name: "瀬田駅  米原方面",
    file: "data/seta_toMaibara.csv",
  },
  {
    id: "ritto_toKyoto",
    name: "栗東駅  京都方面",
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
    const bytes = new Uint8Array(buffer);
    if (typeof TextDecoder === "function") {
      return new TextDecoder("utf-8").decode(bytes);
    }
    return decodeUtf8(bytes);
  } catch (e) {
    logger.error(`readAssetText failed for ${path}`, e);
    return "";
  }
}

function decodeUtf8(bytes) {
  let result = "";
  for (let i = 0; i < bytes.length; i += 1) {
    const byte1 = bytes[i];
    if (byte1 <= 0x7f) {
      result += String.fromCharCode(byte1);
      continue;
    }
    if ((byte1 & 0xe0) === 0xc0) {
      const byte2 = bytes[i + 1];
      if (byte2 === undefined) break;
      const codePoint = ((byte1 & 0x1f) << 6) | (byte2 & 0x3f);
      result += String.fromCharCode(codePoint);
      i += 1;
      continue;
    }
    if ((byte1 & 0xf0) === 0xe0) {
      const byte2 = bytes[i + 1];
      const byte3 = bytes[i + 2];
      if (byte2 === undefined || byte3 === undefined) break;
      const codePoint =
        ((byte1 & 0x0f) << 12) |
        ((byte2 & 0x3f) << 6) |
        (byte3 & 0x3f);
      result += String.fromCharCode(codePoint);
      i += 2;
      continue;
    }
    if ((byte1 & 0xf8) === 0xf0) {
      const byte2 = bytes[i + 1];
      const byte3 = bytes[i + 2];
      const byte4 = bytes[i + 3];
      if (byte2 === undefined || byte3 === undefined || byte4 === undefined) {
        break;
      }
      let codePoint =
        ((byte1 & 0x07) << 18) |
        ((byte2 & 0x3f) << 12) |
        ((byte3 & 0x3f) << 6) |
        (byte4 & 0x3f);
      codePoint -= 0x10000;
      result += String.fromCharCode(
        0xd800 + (codePoint >> 10),
        0xdc00 + (codePoint & 0x3ff)
      );
      i += 3;
      continue;
    }
  }
  return result;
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
  return { minutes, seconds: secs };
}

function formatDeparture(entry) {
  if (!entry) return "--:--";
  const hh = entry.hour.toString().padStart(2, "0");
  const mm = entry.minute.toString().padStart(2, "0");
  const labelPart = entry.label ? ` ${entry.label}` : "";
  return `${hh}:${mm}発${labelPart}`;
}

function formatClock(date) {
  const hh = date.getHours().toString().padStart(2, "0");
  const mm = date.getMinutes().toString().padStart(2, "0");
  return `${hh}:${mm}`;
}

function measureTextLayout(text, size) {
  if (!text) return { width: 0, height: 0 };
  try {
    if (typeof hmUI.getTextLayout === "function") {
      return hmUI.getTextLayout(text, { text_size: size });
    }
  } catch (e) {
    logger.warn("getTextLayout failed, fallback to estimate", e);
  }
  const width = text.length * size * 0.6;
  return { width, height: size };
}

function computeUpcoming(schedule, nowDate) {
  const nowSeconds =
    nowDate.getHours() * 3600 + nowDate.getMinutes() * 60 + nowDate.getSeconds();
  const todayType = getDayType(nowDate);
  const todayList = schedule[todayType] || [];
  const upcoming = [];

  todayList.forEach((entry) => {
    if (entry.sec >= nowSeconds && upcoming.length < 2) {
      upcoming.push({ entry, targetSec: entry.sec, isNextDay: false });
    }
  });

  if (upcoming.length < 2) {
    const nextDate = new Date(nowDate.getTime() + SECOND_PER_DAY * 1000);
    const nextType = getDayType(nextDate);
    const nextList = schedule[nextType] || [];
    for (let i = 0; i < nextList.length && upcoming.length < 2; i += 1) {
      const entry = nextList[i];
      upcoming.push({
        entry,
        targetSec: entry.sec + SECOND_PER_DAY,
        isNextDay: true,
      });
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
    lastTickSec: null,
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
    this.state.widgets.currentTime = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.currentTime,
    });
    this.state.widgets.direction = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.direction,
    });
    this.state.widgets.nextFrameOuter = hmUI.createWidget(
      hmUI.widget.FILL_RECT,
      {
        ...LAYOUT.nextFrameOuter,
      }
    );
    this.state.widgets.nextFrameInner = hmUI.createWidget(
      hmUI.widget.FILL_RECT,
      {
        ...LAYOUT.nextFrameInner,
      }
    );
    this.state.widgets.nextCountdownMin = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.nextCountdownMin,
    });
    this.state.widgets.nextCountdownMinUnit = hmUI.createWidget(
      hmUI.widget.TEXT,
      {
        ...LAYOUT.nextCountdownMinUnit,
      }
    );
    this.state.widgets.nextCountdownSec = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.nextCountdownSec,
    });
    this.state.widgets.nextCountdownSecUnit = hmUI.createWidget(
      hmUI.widget.TEXT,
      {
        ...LAYOUT.nextCountdownSecUnit,
      }
    );
    this.state.widgets.nextLabel = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.nextLabel,
    });
    this.state.widgets.secondFrameOuter = hmUI.createWidget(
      hmUI.widget.FILL_RECT,
      {
        ...LAYOUT.secondFrameOuter,
      }
    );
    this.state.widgets.secondFrameInner = hmUI.createWidget(
      hmUI.widget.FILL_RECT,
      {
        ...LAYOUT.secondFrameInner,
      }
    );
    this.state.widgets.secondCountdownMin = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.secondCountdownMin,
    });
    this.state.widgets.secondCountdownMinUnit = hmUI.createWidget(
      hmUI.widget.TEXT,
      {
        ...LAYOUT.secondCountdownMinUnit,
      }
    );
    this.state.widgets.secondCountdownSec = hmUI.createWidget(hmUI.widget.TEXT, {
      ...LAYOUT.secondCountdownSec,
    });
    this.state.widgets.secondCountdownSecUnit = hmUI.createWidget(
      hmUI.widget.TEXT,
      {
        ...LAYOUT.secondCountdownSecUnit,
      }
    );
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
    const tick = () => {
      const now = new Date();
      const nowSec = Math.floor(now.getTime() / 1000);
      if (this.state.lastTickSec === nowSec) return;
      this.state.lastTickSec = nowSec;
      this.updateView(now);
    };
    if (typeof createTimer === "function") {
      this.state.timerId = createTimer(0, 500, tick);
      return;
    }
    this.state.timerId = createSysTimer(true, 500, tick);
  },

  updateView(nowOverride) {
    const station = STATIONS[this.state.currentIndex];
    const schedule = this.state.schedules[station.id];
    if (!schedule) {
      logger.warn(`No schedule loaded for ${station.id}`);
      return;
    }

    const now = nowOverride || new Date();
    const { upcoming, nowSeconds } = computeUpcoming(schedule, now);

    this.state.widgets.currentTime.setProperty(
      hmUI.prop.TEXT,
      formatClock(now)
    );
    this.state.widgets.direction.setProperty(hmUI.prop.TEXT, station.name);

    const toggleText =
      STATIONS[(this.state.currentIndex + 1) % STATIONS.length].name;
    this.state.widgets.toggleButton.setProperty(hmUI.prop.TEXT, toggleText);

    if (upcoming.length === 0) {
      this.setCountdownText("next", null);
      this.state.widgets.nextLabel.setProperty(
        hmUI.prop.TEXT,
        "ダイヤなし"
      );
      this.setBlockBorder("next", null);
      this.setCountdownText("second", null);
      this.state.widgets.secondLabel.setProperty(
        hmUI.prop.TEXT,
        "ダイヤなし"
      );
      this.setBlockBorder("second", null);
      return;
    }

    const first = upcoming[0];
    const firstRemaining = first.targetSec - nowSeconds;
    const firstCountdown = formatCountdown(firstRemaining);
    this.setCountdownText("next", firstCountdown, {
      isNextDay: Boolean(first.isNextDay),
    });
    this.state.widgets.nextLabel.setProperty(
      hmUI.prop.TEXT,
      formatDeparture(first.entry)
    );
    this.setBlockBorder("next", firstRemaining);

    if (upcoming.length > 1) {
      const second = upcoming[1];
      const secondRemaining = second.targetSec - nowSeconds;
      const secondCountdown = formatCountdown(secondRemaining);
      this.setCountdownText("second", secondCountdown, {
        isNextDay: Boolean(second.isNextDay),
      });
      this.state.widgets.secondLabel.setProperty(
        hmUI.prop.TEXT,
        formatDeparture(second.entry)
      );
      this.setBlockBorder("second", secondRemaining);
    } else {
      this.setCountdownText("second", null);
      this.state.widgets.secondLabel.setProperty(
        hmUI.prop.TEXT,
        "ダイヤなし"
      );
      this.setBlockBorder("second", null);
    }
  },

  setCountdownText(target, countdown, options = {}) {
    const showNextDay = Boolean(options.isNextDay);
    const minText = showNextDay
      ? "翌日"
      : countdown
        ? `${countdown.minutes}`
        : "--";
    const secText = countdown
      ? `${countdown.seconds.toString().padStart(2, "0")}`
      : "--";
    const showUnits = Boolean(countdown) && !showNextDay;
    const showSeconds = Boolean(countdown) && target === "next" && !showNextDay;
    const prefix = target === "next" ? "next" : "second";
    this.state.widgets[`${prefix}CountdownMin`].setProperty(
      hmUI.prop.TEXT,
      minText
    );
    this.state.widgets[`${prefix}CountdownMinUnit`].setProperty(
      hmUI.prop.TEXT,
      showUnits ? "分" : ""
    );
    this.state.widgets[`${prefix}CountdownSec`].setProperty(
      hmUI.prop.TEXT,
      showSeconds ? secText : ""
    );
    this.state.widgets[`${prefix}CountdownSecUnit`].setProperty(
      hmUI.prop.TEXT,
      showSeconds ? "秒" : ""
    );
    this.layoutCountdown(target, {
      minText,
      secText,
      showSeconds,
    });
  },

  layoutCountdown(target, data) {
    try {
    const prefix = target === "next" ? "next" : "second";
    const isNext = target === "next";
    const frame = isNext ? LAYOUT.nextFrameInner : LAYOUT.secondFrameInner;
    const rowLayout = isNext ? LAYOUT.nextCountdownMin : LAYOUT.secondCountdownMin;
    const centerX = frame.x + frame.w / 2;
    const availableWidth = frame.w - COUNTDOWN_INNER_PADDING * 2;
    const baseSizes = {
      min: isNext ? LAYOUT.nextCountdownMin.text_size : LAYOUT.secondCountdownMin.text_size,
      minUnit: isNext
        ? LAYOUT.nextCountdownMinUnit.text_size
        : LAYOUT.secondCountdownMinUnit.text_size,
      sec: isNext ? LAYOUT.nextCountdownSec.text_size : LAYOUT.secondCountdownSec.text_size,
      secUnit: isNext
        ? LAYOUT.nextCountdownSecUnit.text_size
        : LAYOUT.secondCountdownSecUnit.text_size,
    };

    let minText = data.minText;
    let secText = data.secText;
    let minUnitText = minText === "--" ? "" : "分";
    let secUnitText = data.showSeconds ? "秒" : "";

    let showSeconds = data.showSeconds;
    let sizes = { ...baseSizes };
    let layouts = {
      min: measureTextLayout(minText, sizes.min),
      minUnit: measureTextLayout(minUnitText, sizes.minUnit),
      sec: showSeconds ? measureTextLayout(secText, sizes.sec) : { width: 0, height: 0 },
      secUnit: showSeconds ? measureTextLayout(secUnitText, sizes.secUnit) : { width: 0, height: 0 },
    };

    const segWidth = (layout) =>
      layout.width > 0
        ? Math.ceil(layout.width) + TEXT_BOUNDS_PAD + TEXT_OVERHANG_PAD
        : 0;
    const calcTotal = () => {
      let total =
        segWidth(layouts.min) +
        segWidth(layouts.minUnit) +
        (minUnitText ? COUNTDOWN_GAP_MIN_UNIT : 0);
      if (showSeconds) {
        total +=
          segWidth(layouts.sec) +
          segWidth(layouts.secUnit) +
          COUNTDOWN_GAP_UNIT_SEC;
      }
      return total;
    };

    let totalWidth = calcTotal();
    if (showSeconds && totalWidth > availableWidth) {
      showSeconds = false;
      this.state.widgets[`${prefix}CountdownSec`].setProperty(hmUI.prop.TEXT, "");
      this.state.widgets[`${prefix}CountdownSecUnit`].setProperty(
        hmUI.prop.TEXT,
        ""
      );
      layouts.sec = { width: 0, height: 0 };
      layouts.secUnit = { width: 0, height: 0 };
      totalWidth = calcTotal();
    }

    let shrinkAttempts = 0;
    while (totalWidth > availableWidth && sizes.min > MIN_FONT_SIZE && shrinkAttempts < 6) {
      shrinkAttempts += 1;
      sizes = {
        min: Math.max(sizes.min - px(2), MIN_FONT_SIZE),
        minUnit: Math.max(sizes.minUnit - px(2), MIN_FONT_SIZE),
        sec: Math.max(sizes.sec - px(2), MIN_FONT_SIZE),
        secUnit: Math.max(sizes.secUnit - px(2), MIN_FONT_SIZE),
      };
      layouts = {
        min: measureTextLayout(minText, sizes.min),
        minUnit: measureTextLayout(minUnitText, sizes.minUnit),
        sec: showSeconds ? measureTextLayout(secText, sizes.sec) : { width: 0, height: 0 },
        secUnit: showSeconds ? measureTextLayout(secUnitText, sizes.secUnit) : { width: 0, height: 0 },
      };
      totalWidth = calcTotal();
    }

    if (totalWidth > availableWidth && minText.length > 3) {
      minText = "999+";
      minUnitText = "分";
      layouts = {
        min: measureTextLayout(minText, sizes.min),
        minUnit: measureTextLayout(minUnitText, sizes.minUnit),
        sec: showSeconds ? measureTextLayout(secText, sizes.sec) : { width: 0, height: 0 },
        secUnit: showSeconds ? measureTextLayout(secUnitText, sizes.secUnit) : { width: 0, height: 0 },
      };
      totalWidth = calcTotal();
    }

    const startX = centerX - totalWidth / 2;
    const rowY = rowLayout.y;
    const rowH = rowLayout.h;

    const applyBox = (key, layout, size, x) => {
      const height = Math.ceil(layout.height || size);
      const h = Math.max(rowH, height + TEXT_BOUNDS_PAD);
      const y = rowY;
      this.state.widgets[key].setProperty(hmUI.prop.TEXT_SIZE, size);
      this.state.widgets[key].setProperty(hmUI.prop.X, Math.floor(x));
      this.state.widgets[key].setProperty(hmUI.prop.Y, y);
      this.state.widgets[key].setProperty(hmUI.prop.W, segWidth(layout));
      this.state.widgets[key].setProperty(hmUI.prop.H, h);
    };

    let cursorX = startX;
    this.state.widgets[`${prefix}CountdownMin`].setProperty(hmUI.prop.TEXT, minText);
    applyBox(`${prefix}CountdownMin`, layouts.min, sizes.min, cursorX);
    cursorX += segWidth(layouts.min);

    if (minUnitText) {
      cursorX += COUNTDOWN_GAP_MIN_UNIT;
      applyBox(
        `${prefix}CountdownMinUnit`,
        layouts.minUnit,
        sizes.minUnit,
        cursorX
      );
      cursorX += segWidth(layouts.minUnit);
    } else {
      this.state.widgets[`${prefix}CountdownMinUnit`].setProperty(hmUI.prop.W, 0);
    }

    if (showSeconds) {
      cursorX += COUNTDOWN_GAP_UNIT_SEC;
      this.state.widgets[`${prefix}CountdownSec`].setProperty(hmUI.prop.TEXT, secText);
      applyBox(`${prefix}CountdownSec`, layouts.sec, sizes.sec, cursorX);
      cursorX += segWidth(layouts.sec);
      applyBox(
        `${prefix}CountdownSecUnit`,
        layouts.secUnit,
        sizes.secUnit,
        cursorX
      );
    } else {
      this.state.widgets[`${prefix}CountdownSec`].setProperty(hmUI.prop.W, 0);
      this.state.widgets[`${prefix}CountdownSecUnit`].setProperty(hmUI.prop.W, 0);
    }
    } catch (e) {
      logger.warn("layoutCountdown failed", e);
    }
  },

  setBlockBorder(target, remainingSeconds) {
    const isSecond = target !== "next";
    let color = isSecond ? BORDER_IDLE_SUB : BORDER_IDLE;
    if (typeof remainingSeconds === "number") {
      if (remainingSeconds >= 300) {
        color = isSecond ? BORDER_GREEN_SUB : BORDER_GREEN;
      } else {
        color = isSecond ? BORDER_RED_SUB : BORDER_RED;
      }
    }
    const key = target === "next" ? "nextFrameOuter" : "secondFrameOuter";
    this.state.widgets[key].setProperty(hmUI.prop.COLOR, color);
  },
});
