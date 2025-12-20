import * as hmUI from "@zos/ui";
import { getDeviceInfo } from "@zos/device";
import { px } from "@zos/utils";

export const { width: DEVICE_WIDTH, height: DEVICE_HEIGHT } = getDeviceInfo();

const COUNTDOWN_CENTER_X = DEVICE_WIDTH / 2;
const COUNTDOWN_SHIFT_X = px(12);
const NEXT_MIN_W = px(120);
const NEXT_MIN_UNIT_W = px(26);
const NEXT_SEC_W = px(88);
const NEXT_SEC_UNIT_W = px(60);
const NEXT_PAD_NUM_UNIT = 0;
const NEXT_PAD_UNIT_SEC = px(-4);
const NEXT_START_X =
  COUNTDOWN_CENTER_X -
  (NEXT_MIN_W +
    NEXT_MIN_UNIT_W +
    NEXT_SEC_W +
    NEXT_SEC_UNIT_W +
    (NEXT_PAD_NUM_UNIT + NEXT_PAD_UNIT_SEC)) /
    2 -
  COUNTDOWN_SHIFT_X;
const SECOND_MIN_W = px(88);
const SECOND_MIN_UNIT_W = px(20);
const SECOND_SEC_W = px(72);
const SECOND_SEC_UNIT_W = px(48);
const SECOND_PAD_NUM_UNIT = 0;
const SECOND_PAD_UNIT_SEC = px(-4);
const SECOND_START_X =
  COUNTDOWN_CENTER_X -
  (SECOND_MIN_W +
    SECOND_MIN_UNIT_W +
    SECOND_SEC_W +
    SECOND_SEC_UNIT_W +
    (SECOND_PAD_NUM_UNIT + SECOND_PAD_UNIT_SEC)) /
    2 -
  COUNTDOWN_SHIFT_X;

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
    y: px(204),
    w: NEXT_MIN_W,
    h: px(86),
    color: 0xffffff,
    text_size: px(54),
    align_h: hmUI.align.RIGHT,
    align_v: hmUI.align.BOTTOM,
  },
  nextCountdownMinUnit: {
    text: "分",
    x: NEXT_START_X + NEXT_MIN_W + NEXT_PAD_NUM_UNIT,
    y: px(196),
    w: NEXT_MIN_UNIT_W,
    h: px(86),
    color: 0xffffff,
    text_size: px(24),
    align_h: hmUI.align.LEFT,
    align_v: hmUI.align.BOTTOM,
  },
  nextCountdownSec: {
    text: "--",
    x:
      NEXT_START_X +
      NEXT_MIN_W +
      NEXT_MIN_UNIT_W +
      NEXT_PAD_NUM_UNIT +
      NEXT_PAD_UNIT_SEC,
    y: px(196),
    w: NEXT_SEC_W,
    h: px(86),
    color: 0xffffff,
    text_size: px(54),
    align_h: hmUI.align.RIGHT,
    align_v: hmUI.align.BOTTOM,
  },
  nextCountdownSecUnit: {
    text: "秒後",
    x:
      NEXT_START_X +
      NEXT_MIN_W +
      NEXT_MIN_UNIT_W +
      NEXT_SEC_W +
      NEXT_PAD_NUM_UNIT +
      NEXT_PAD_UNIT_SEC,
    y: px(196),
    w: NEXT_SEC_UNIT_W,
    h: px(86),
    color: 0xffffff,
    text_size: px(24),
    align_h: hmUI.align.LEFT,
    align_v: hmUI.align.BOTTOM,
  },
  nextLabel: {
    text: "",
    x: px(24),
    y: px(168),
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
    y: px(356),
    w: SECOND_MIN_W,
    h: px(70),
    color: 0xffffff,
    text_size: px(40),
    align_h: hmUI.align.RIGHT,
    align_v: hmUI.align.BOTTOM,
  },
  secondCountdownMinUnit: {
    text: "分",
    x: SECOND_START_X + SECOND_MIN_W + SECOND_PAD_NUM_UNIT,
    y: px(356),
    w: SECOND_MIN_UNIT_W,
    h: px(70),
    color: 0xffffff,
    text_size: px(20),
    align_h: hmUI.align.LEFT,
    align_v: hmUI.align.BOTTOM,
  },
  secondCountdownSec: {
    text: "--",
    x:
      SECOND_START_X +
      SECOND_MIN_W +
      SECOND_MIN_UNIT_W +
      SECOND_PAD_NUM_UNIT +
      SECOND_PAD_UNIT_SEC,
    y: px(356),
    w: SECOND_SEC_W,
    h: px(70),
    color: 0xffffff,
    text_size: px(40),
    align_h: hmUI.align.RIGHT,
    align_v: hmUI.align.BOTTOM,
  },
  secondCountdownSecUnit: {
    text: "秒後",
    x:
      SECOND_START_X +
      SECOND_MIN_W +
      SECOND_MIN_UNIT_W +
      SECOND_SEC_W +
      SECOND_PAD_NUM_UNIT +
      SECOND_PAD_UNIT_SEC,
    y: px(356),
    w: SECOND_SEC_UNIT_W,
    h: px(70),
    color: 0xffffff,
    text_size: px(20),
    align_h: hmUI.align.LEFT,
    align_v: hmUI.align.BOTTOM,
  },
  secondLabel: {
    text: "",
    x: px(24),
    y: px(332),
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
