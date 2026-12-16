import { validateGame, type Game, type ValidationIssue } from "@/lib/game/types";

/**
 * Prepare a freshly-saved authoring draft for the live player provider.
 *
 * The playtest must never replace a different pack: the provider owns `gameId`,
 * so the draft is accepted only when its id matches that exact identity.
 * Validation errors are surfaced to the caller instead of being swallowed —
 * a failed playtest must never fall back to stale in-memory content.
 */
export function preparePreviewGame(
  gameId: string,
  next: Game,
): { game: Game; issues: ValidationIssue[] } {
  if (!gameId) throw new Error("当前没有选中的探索包，无法同步试玩数据。");
  if (!next || next.id !== gameId) {
    throw new Error("试玩数据与当前探索包不一致，已保留编辑内容，请重试。");
  }
  return validateGame(next);
}
