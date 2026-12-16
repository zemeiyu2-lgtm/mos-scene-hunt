import { describe, expect, it } from "vitest";
import type { Game } from "@/lib/game/types";
import { preparePreviewGame } from "@/lib/game/preview-sync";

function makeGame(overrides: Partial<Game> = {}): Game {
  return {
    id: "authored-hunt",
    version: "1.0.0",
    title: "试玩同步测试",
    description: "用于验证编辑器与 Provider 的数据交接。",
    language: "zh-CN",
    estimatedMinutes: 20,
    startLocation: { lat: 14.584481, lng: 120.9794 },
    entrySceneId: "start",
    huntArea: {
      center: { lat: 14.584481, lng: 120.9794 },
      radiusMeters: 120,
      shape: "circle",
      name: "测试区域",
    },
    scenes: [
      {
        id: "start",
        title: "起点",
        story: "集合点。",
        location: { lat: 14.584481, lng: 120.9794, radius: 15, name: "起点" },
        nextSceneId: null,
        challenge: { type: "keyword", question: "写下关键词", answer: "开始" },
        reward: { type: "keyword", title: "线索", value: "出发" },
      },
    ],
    ...overrides,
  };
}

describe("playtest provider sync", () => {
  it("accepts the saved draft for the provider's own gameId", () => {
    const game = makeGame({ title: "最新标题" });
    const result = preparePreviewGame("authored-hunt", game);
    expect(result.game.id).toBe("authored-hunt");
    expect(result.game.title).toBe("最新标题");
  });

  it("refuses to replace another pack", () => {
    expect(() => preparePreviewGame("other-hunt", makeGame())).toThrow(/探索包不一致/);
  });

  it("refuses an empty gameId", () => {
    expect(() => preparePreviewGame("", makeGame())).toThrow(/没有选中/);
  });

  it("surfaces validation errors instead of returning stale bytes", () => {
    expect(() => preparePreviewGame("authored-hunt", makeGame({ title: "" }))).toThrow();
  });
});
