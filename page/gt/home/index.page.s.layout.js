import * as hmUI from "@zos/ui";
import { getDeviceInfo } from "@zos/device";
import { px } from "@zos/utils";

export const { width: DEVICE_WIDTH, height: DEVICE_HEIGHT } = getDeviceInfo();

const COUNTDOWN_CENTER_X = DEVICE_WIDTH / 2;
const NEXT_MIN_W = px(120);
const NEXT_MIN_UNIT_W = px(32);
const NEXT_SEC_W = px(120);
const NEXT_SEC_UNIT_W = px(56);
const NEXT_START_X =
  COUNTDOWN_CENTER_X -
  (NEXT_MIN_W + NEXT_MIN_UNIT_W + NEXT_SEC_W + NEXT_SEC_UNIT_W) / 2;
const SECOND_MIN_W = px(100);
const SECOND_MIN_UNIT_W = px(28);
const SECOND_SEC_W = px(100);
const SECOND_SEC_UNIT_W = px(48);
const SECOND_START_X =
  COUNTDOWN_CENTER_X -
  (SECOND_MIN_W + SECOND_MIN_UNIT_W + SECOND_SEC_W + SECOND_SEC_UNIT_W) / 2;

export const LAYOUT = {
  header: {
    text: "",
    x: px(24),
    y: px(72),
    w: DEVICE_WIDTH - px(48),
    h: px(90),
    color: 0xffffff,
    text_size: px(22),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
    text_style: hmUI.text_style.WRAP,
  },
  nextCountdownMin: {
    text: "--",
    x: NEXT_START_X,
    y: px(218),
    w: NEXT_MIN_W,
    h: px(86),
    color: 0xffffff,
    text_size: px(54),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  nextCountdownMinUnit: {
    text: "分",
    x: NEXT_START_X + NEXT_MIN_W,
    y: px(218),
    w: NEXT_MIN_UNIT_W,
    h: px(86),
    color: 0xffffff,
    text_size: px(24),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  nextCountdownSec: {
    text: "--",
    x: NEXT_START_X + NEXT_MIN_W + NEXT_MIN_UNIT_W,
    y: px(218),
    w: NEXT_SEC_W,
    h: px(86),
    color: 0xffffff,
    text_size: px(54),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  nextCountdownSecUnit: {
    text: "秒後",
    x: NEXT_START_X + NEXT_MIN_W + NEXT_MIN_UNIT_W + NEXT_SEC_W,
    y: px(218),
    w: NEXT_SEC_UNIT_W,
    h: px(86),
    color: 0xffffff,
    text_size: px(24),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  nextLabel: {
    text: "",
    x: px(24),
    y: px(170),
    w: DEVICE_WIDTH - px(48),
    h: px(48),
    color: 0xa0a0a0,
    text_size: px(24),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondCountdownMin: {
    text: "--",
    x: SECOND_START_X,
    y: px(370),
    w: SECOND_MIN_W,
    h: px(70),
    color: 0xffffff,
    text_size: px(40),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondCountdownMinUnit: {
    text: "分",
    x: SECOND_START_X + SECOND_MIN_W,
    y: px(370),
    w: SECOND_MIN_UNIT_W,
    h: px(70),
    color: 0xffffff,
    text_size: px(20),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondCountdownSec: {
    text: "--",
    x: SECOND_START_X + SECOND_MIN_W + SECOND_MIN_UNIT_W,
    y: px(370),
    w: SECOND_SEC_W,
    h: px(70),
    color: 0xffffff,
    text_size: px(40),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondCountdownSecUnit: {
    text: "秒後",
    x: SECOND_START_X + SECOND_MIN_W + SECOND_MIN_UNIT_W + SECOND_SEC_W,
    y: px(370),
    w: SECOND_SEC_UNIT_W,
    h: px(70),
    color: 0xffffff,
    text_size: px(20),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondLabel: {
    text: "",
    x: px(24),
    y: px(320),
    w: DEVICE_WIDTH - px(48),
    h: px(44),
    color: 0xa0a0a0,
    text_size: px(22),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  toggleButton: {
    x: px(24),
    y: DEVICE_HEIGHT - px(120),
    w: DEVICE_WIDTH - px(48),
    h: px(76),
    text_size: px(22),
    radius: px(12),
    normal_color: 0x2c2c2c,
    press_color: 0x3a3a3a,
    color: 0xffffff,
    text: "",
  },
};
