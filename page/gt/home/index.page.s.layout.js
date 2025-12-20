import * as hmUI from "@zos/ui";
import { getDeviceInfo } from "@zos/device";
import { px } from "@zos/utils";

export const { width: DEVICE_WIDTH, height: DEVICE_HEIGHT } = getDeviceInfo();

const SCREEN_PADDING_X = px(24);
const CONTENT_WIDTH = DEVICE_WIDTH - SCREEN_PADDING_X * 2;

const TOP_TIME_Y = px(44);
const TOP_TIME_H = px(24);
const TOP_TIME_SIZE = px(20);
const TOP_TIME_COLOR = 0x9a9a9a;

const DIRECTION_Y = px(84);
const DIRECTION_H = px(42);
const DIRECTION_SIZE = px(22);

const BLOCK_RADIUS = px(16);
const BLOCK_BORDER = px(3);
const BLOCK_GAP = px(16);

const NEXT_BLOCK_Y = px(132);
const NEXT_BLOCK_H = px(128);

const SECOND_BLOCK_Y = NEXT_BLOCK_Y + NEXT_BLOCK_H + BLOCK_GAP;
const SECOND_BLOCK_H = px(104);

const COUNTDOWN_CENTER_X = DEVICE_WIDTH / 2;

const NEXT_MIN_W = px(120);
const NEXT_MIN_UNIT_W = px(26);
const NEXT_SEC_W = px(88);
const NEXT_SEC_UNIT_W = px(48);
const NEXT_PAD_NUM_UNIT = px(2);
const NEXT_PAD_UNIT_SEC = px(6);
const NEXT_START_X =
  COUNTDOWN_CENTER_X -
  (NEXT_MIN_W +
    NEXT_MIN_UNIT_W +
    NEXT_SEC_W +
    NEXT_SEC_UNIT_W +
    NEXT_PAD_NUM_UNIT +
    NEXT_PAD_UNIT_SEC) /
    2;
const NEXT_ROW_Y = NEXT_BLOCK_Y + px(35);
const NEXT_ROW_H = px(50);
const NEXT_LABEL_Y = NEXT_BLOCK_Y + px(88);
const NEXT_LABEL_H = px(36);

const SECOND_MIN_W = px(100);
const SECOND_MIN_UNIT_W = px(24);
const SECOND_SEC_W = 0;
const SECOND_SEC_UNIT_W = 0;
const SECOND_PAD_NUM_UNIT = px(2);
const SECOND_PAD_UNIT_SEC = 0;
const SECOND_START_X =
  COUNTDOWN_CENTER_X -
  (SECOND_MIN_W +
    SECOND_MIN_UNIT_W +
    SECOND_SEC_W +
    SECOND_SEC_UNIT_W +
    SECOND_PAD_NUM_UNIT +
    SECOND_PAD_UNIT_SEC) /
    2;
const SECOND_ROW_Y = SECOND_BLOCK_Y + px(24);
const SECOND_ROW_H = px(40);
const SECOND_LABEL_Y = SECOND_BLOCK_Y + px(72);
const SECOND_LABEL_H = px(32);

const INNER_RADIUS = BLOCK_RADIUS - BLOCK_BORDER;

export const LAYOUT = {
  currentTime: {
    text: "--:--",
    x: SCREEN_PADDING_X,
    y: TOP_TIME_Y,
    w: CONTENT_WIDTH,
    h: TOP_TIME_H,
    color: TOP_TIME_COLOR,
    text_size: TOP_TIME_SIZE,
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  direction: {
    text: "",
    x: SCREEN_PADDING_X,
    y: DIRECTION_Y,
    w: CONTENT_WIDTH,
    h: DIRECTION_H,
    color: 0xffffff,
    text_size: DIRECTION_SIZE,
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
    text_style: hmUI.text_style.WRAP,
  },
  nextFrameOuter: {
    x: SCREEN_PADDING_X,
    y: NEXT_BLOCK_Y,
    w: CONTENT_WIDTH,
    h: NEXT_BLOCK_H,
    color: 0x2ecc71,
    radius: BLOCK_RADIUS,
  },
  nextFrameInner: {
    x: SCREEN_PADDING_X + BLOCK_BORDER,
    y: NEXT_BLOCK_Y + BLOCK_BORDER,
    w: CONTENT_WIDTH - BLOCK_BORDER * 2,
    h: NEXT_BLOCK_H - BLOCK_BORDER * 2,
    color: 0x000000,
    radius: INNER_RADIUS,
  },
  nextCountdownMin: {
    text: "--",
    x: NEXT_START_X,
    y: NEXT_ROW_Y,
    w: NEXT_MIN_W,
    h: NEXT_ROW_H,
    color: 0xffffff,
    text_size: px(56),
    align_h: hmUI.align.RIGHT,
    align_v: hmUI.align.BOTTOM,
  },
  nextCountdownMinUnit: {
    text: "分",
    x: NEXT_START_X + NEXT_MIN_W + NEXT_PAD_NUM_UNIT,
    y: NEXT_ROW_Y,
    w: NEXT_MIN_UNIT_W,
    h: NEXT_ROW_H,
    color: 0xffffff,
    text_size: px(28),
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
    y: NEXT_ROW_Y,
    w: NEXT_SEC_W,
    h: NEXT_ROW_H,
    color: 0xffffff,
    text_size: px(40),
    align_h: hmUI.align.RIGHT,
    align_v: hmUI.align.BOTTOM,
  },
  nextCountdownSecUnit: {
    text: "秒",
    x:
      NEXT_START_X +
      NEXT_MIN_W +
      NEXT_MIN_UNIT_W +
      NEXT_SEC_W +
      NEXT_PAD_NUM_UNIT +
      NEXT_PAD_UNIT_SEC,
    y: NEXT_ROW_Y,
    w: NEXT_SEC_UNIT_W,
    h: NEXT_ROW_H,
    color: 0xffffff,
    text_size: px(24),
    align_h: hmUI.align.LEFT,
    align_v: hmUI.align.BOTTOM,
  },
  nextLabel: {
    text: "",
    x: SCREEN_PADDING_X,
    y: NEXT_LABEL_Y,
    w: CONTENT_WIDTH,
    h: NEXT_LABEL_H,
    color: 0xc0c0c0,
    text_size: px(22),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondFrameOuter: {
    x: SCREEN_PADDING_X,
    y: SECOND_BLOCK_Y,
    w: CONTENT_WIDTH,
    h: SECOND_BLOCK_H,
    color: 0x2ecc71,
    radius: BLOCK_RADIUS,
  },
  secondFrameInner: {
    x: SCREEN_PADDING_X + BLOCK_BORDER,
    y: SECOND_BLOCK_Y + BLOCK_BORDER,
    w: CONTENT_WIDTH - BLOCK_BORDER * 2,
    h: SECOND_BLOCK_H - BLOCK_BORDER * 2,
    color: 0x000000,
    radius: INNER_RADIUS,
  },
  secondCountdownMin: {
    text: "--",
    x: SECOND_START_X,
    y: SECOND_ROW_Y,
    w: SECOND_MIN_W,
    h: SECOND_ROW_H,
    color: 0xffffff,
    text_size: px(40),
    align_h: hmUI.align.RIGHT,
    align_v: hmUI.align.BOTTOM,
  },
  secondCountdownMinUnit: {
    text: "分",
    x: SECOND_START_X + SECOND_MIN_W + SECOND_PAD_NUM_UNIT,
    y: SECOND_ROW_Y,
    w: SECOND_MIN_UNIT_W,
    h: SECOND_ROW_H,
    color: 0xffffff,
    text_size: px(20),
    align_h: hmUI.align.LEFT,
    align_v: hmUI.align.BOTTOM,
  },
  secondCountdownSec: {
    text: "",
    x:
      SECOND_START_X +
      SECOND_MIN_W +
      SECOND_MIN_UNIT_W +
      SECOND_PAD_NUM_UNIT +
      SECOND_PAD_UNIT_SEC,
    y: SECOND_ROW_Y,
    w: SECOND_SEC_W,
    h: SECOND_ROW_H,
    color: 0xffffff,
    text_size: px(32),
    align_h: hmUI.align.RIGHT,
    align_v: hmUI.align.BOTTOM,
  },
  secondCountdownSecUnit: {
    text: "",
    x:
      SECOND_START_X +
      SECOND_MIN_W +
      SECOND_MIN_UNIT_W +
      SECOND_SEC_W +
      SECOND_PAD_NUM_UNIT +
      SECOND_PAD_UNIT_SEC,
    y: SECOND_ROW_Y,
    w: SECOND_SEC_UNIT_W,
    h: SECOND_ROW_H,
    color: 0xffffff,
    text_size: px(18),
    align_h: hmUI.align.LEFT,
    align_v: hmUI.align.BOTTOM,
  },
  secondLabel: {
    text: "",
    x: SCREEN_PADDING_X,
    y: SECOND_LABEL_Y,
    w: CONTENT_WIDTH,
    h: SECOND_LABEL_H,
    color: 0xb0b0b0,
    text_size: px(20),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  toggleButton: {
    x: SCREEN_PADDING_X,
    y: DEVICE_HEIGHT - px(120),
    w: CONTENT_WIDTH,
    h: px(76),
    text_size: px(22),
    radius: px(12),
    normal_color: 0x2c2c2c,
    press_color: 0x3a3a3a,
    color: 0xffffff,
    text: "",
  },
};
