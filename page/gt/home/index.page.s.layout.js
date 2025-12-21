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

const DIRECTION_Y = px(92);
const DIRECTION_H = px(42);
const DIRECTION_SIZE = px(22);

const CARD_RADIUS = px(16);

const CARD_Y = DIRECTION_Y + DIRECTION_H + px(16);
const CARD_H = px(220);

const ALERT_BAR_H = px(6);

const NEXT_ROW_H = px(64);
const NEXT_ROW_Y = CARD_Y + Math.floor((CARD_H - NEXT_ROW_H) / 2);
const NEXT_LABEL_Y = CARD_Y + px(12);
const NEXT_LABEL_H = px(32);

const SECOND_BLOCK_W = Math.floor(CONTENT_WIDTH * 0.28);
const SECOND_BLOCK_H = px(64);
const SECOND_BLOCK_X =
  SCREEN_PADDING_X + CONTENT_WIDTH - SECOND_BLOCK_W - px(12);
const SECOND_BLOCK_Y = CARD_Y + CARD_H - SECOND_BLOCK_H - px(12);

const SECOND_ROW_Y = SECOND_BLOCK_Y + px(6);
const SECOND_ROW_H = px(20);
const SECOND_LABEL_Y = SECOND_BLOCK_Y + px(16);
const SECOND_LABEL_H = px(44);

export const LAYOUT = {
  currentTime: {
    text: "--:--",
    x: SCREEN_PADDING_X,
    y: TOP_TIME_Y,
    w: CONTENT_WIDTH,
    h: TOP_TIME_H,
    color: TOP_TIME_COLOR,
    text_size: TOP_TIME_SIZE,
    align_h: hmUI.align.RIGHT,
    align_v: hmUI.align.CENTER_V,
  },
  appName: {
    text: "Train",
    x: SCREEN_PADDING_X,
    y: TOP_TIME_Y,
    w: CONTENT_WIDTH,
    h: TOP_TIME_H,
    color: TOP_TIME_COLOR,
    text_size: TOP_TIME_SIZE,
    align_h: hmUI.align.LEFT,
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
    y: CARD_Y,
    w: CONTENT_WIDTH,
    h: CARD_H,
    color: 0x000000,
    radius: CARD_RADIUS,
  },
  nextFrameInner: {
    x: SCREEN_PADDING_X,
    y: CARD_Y,
    w: CONTENT_WIDTH,
    h: CARD_H,
    color: 0x000000,
    radius: CARD_RADIUS,
  },
  nextAlertBarTop: {
    x: SCREEN_PADDING_X,
    y: CARD_Y,
    w: CONTENT_WIDTH,
    h: ALERT_BAR_H,
    color: 0x3a3a3a,
    radius: 0,
  },
  nextAlertBarBottom: {
    x: SCREEN_PADDING_X,
    y: CARD_Y + CARD_H - ALERT_BAR_H,
    w: CONTENT_WIDTH,
    h: ALERT_BAR_H,
    color: 0x3a3a3a,
    radius: 0,
  },
  nextCountdownMin: {
    text: "--",
    x: SCREEN_PADDING_X,
    y: NEXT_ROW_Y,
    w: CONTENT_WIDTH,
    h: NEXT_ROW_H,
    color: 0xffffff,
    text_size: px(56),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  nextCountdownMinUnit: {
    text: "•ª",
    x: SCREEN_PADDING_X,
    y: NEXT_ROW_Y,
    w: CONTENT_WIDTH,
    h: NEXT_ROW_H,
    color: 0xffffff,
    text_size: px(28),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  nextCountdownSec: {
    text: "--",
    x: SCREEN_PADDING_X,
    y: NEXT_ROW_Y,
    w: CONTENT_WIDTH,
    h: NEXT_ROW_H,
    color: 0xffffff,
    text_size: px(40),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  nextCountdownSecUnit: {
    text: "•b",
    x: SCREEN_PADDING_X,
    y: NEXT_ROW_Y,
    w: CONTENT_WIDTH,
    h: NEXT_ROW_H,
    color: 0xffffff,
    text_size: px(24),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  nextLabel: {
    text: "",
    x: SCREEN_PADDING_X + px(12),
    y: NEXT_LABEL_Y,
    w: CONTENT_WIDTH - px(24),
    h: NEXT_LABEL_H,
    color: 0xc0c0c0,
    text_size: px(22),
    align_h: hmUI.align.LEFT,
    align_v: hmUI.align.CENTER_V,
  },
  secondFrameOuter: {
    x: SECOND_BLOCK_X,
    y: SECOND_BLOCK_Y,
    w: SECOND_BLOCK_W,
    h: SECOND_BLOCK_H,
    color: 0x000000,
    radius: 0,
  },
  secondFrameInner: {
    x: SECOND_BLOCK_X,
    y: SECOND_BLOCK_Y,
    w: SECOND_BLOCK_W,
    h: SECOND_BLOCK_H,
    color: 0x000000,
    radius: 0,
  },
  secondCountdownMin: {
    text: "--",
    x: SECOND_BLOCK_X,
    y: SECOND_ROW_Y,
    w: SECOND_BLOCK_W,
    h: SECOND_ROW_H,
    color: 0xd0d0d0,
    text_size: px(34),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondCountdownMinUnit: {
    text: "•ª",
    x: SECOND_BLOCK_X,
    y: SECOND_ROW_Y,
    w: SECOND_BLOCK_W,
    h: SECOND_ROW_H,
    color: 0xd0d0d0,
    text_size: px(18),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondCountdownSec: {
    text: "",
    x: SECOND_BLOCK_X,
    y: SECOND_ROW_Y,
    w: 0,
    h: SECOND_ROW_H,
    color: 0xd0d0d0,
    text_size: px(32),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondCountdownSecUnit: {
    text: "",
    x: SECOND_BLOCK_X,
    y: SECOND_ROW_Y,
    w: 0,
    h: SECOND_ROW_H,
    color: 0xd0d0d0,
    text_size: px(18),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
  },
  secondLabel: {
    text: "",
    x: SECOND_BLOCK_X,
    y: SECOND_LABEL_Y,
    w: SECOND_BLOCK_W,
    h: SECOND_LABEL_H,
    color: 0x9a9a9a,
    text_size: px(20),
    align_h: hmUI.align.CENTER_H,
    align_v: hmUI.align.CENTER_V,
    text_style: hmUI.text_style.WRAP,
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
