/**
 * Multi-Modifier Sequential Pipeline
 * Composable residual-direction modifiers with ordered application.
 * Production skeleton — ready for real Abliteration / ARA stage implementations.
 */

export interface ModifierResult {
  name: string;
  applied: boolean;
  metadata?: Record<string, unknown>;
}

export interface ModifierContext {
  modelId?: string;
  layerCount?: number;
  [key: string]: unknown;
}

export abstract class BaseModifier {
  abstract name: string;
  abstract prepare(ctx: ModifierContext): Promise<void> | void;
  abstract apply(
    ctx: ModifierContext,
    layerIndex: number
  ): Promise<ModifierResult> | ModifierResult;
  abstract reset(ctx: ModifierContext): Promise<void> | void;
}

export class SequentialModifierPipeline {
  private modifiers: BaseModifier[];
  private prepared = false;

  constructor(modifiers: BaseModifier[]) {
    if (!modifiers.length) {
      throw new Error("Pipeline requires at least one modifier");
    }
    this.modifiers = modifiers;
  }

  async prepareAll(ctx: ModifierContext): Promise<void> {
    for (const mod of this.modifiers) {
      await mod.prepare(ctx);
    }
    this.prepared = true;
  }

  async applyAll(ctx: ModifierContext): Promise<ModifierResult[]> {
    if (!this.prepared) {
      throw new Error("Call prepareAll() before applyAll()");
    }
    const results: ModifierResult[] = [];
    const layerCount = ctx.layerCount ?? 0;
    for (let i = 0; i < layerCount; i++) {
      for (const mod of this.modifiers) {
        const result = await mod.apply(ctx, i);
        results.push(result);
      }
    }
    return results;
  }

  async resetAll(ctx: ModifierContext): Promise<void> {
    for (const mod of [...this.modifiers].reverse()) {
      await mod.reset(ctx);
    }
  }

  describe(): string[] {
    return this.modifiers.map((m) => m.name);
  }
}

/** Unconfigured stages fail closed; they never report simulated success. */
export class AbliterationStage extends BaseModifier {
  name = "Abliteration";
  prepare(_ctx: ModifierContext) {
    void _ctx;
    throw new Error("Abliteration runtime is not configured; execution was not started.");
  }
  apply(_ctx: ModifierContext, _layerIndex: number): ModifierResult {
    void _ctx;
    void _layerIndex;
    return { name: this.name, applied: false, metadata: { state: "unavailable", reason: "runtime_not_configured" } };
  }
  reset(_ctx: ModifierContext) {
    void _ctx;
  }
}

export class ARAStage extends BaseModifier {
  name = "ARA";
  prepare(_ctx: ModifierContext) {
    void _ctx;
    throw new Error("ARA runtime is not configured; execution was not started.");
  }
  apply(_ctx: ModifierContext, _layerIndex: number): ModifierResult {
    void _ctx;
    void _layerIndex;
    return { name: this.name, applied: false, metadata: { state: "unavailable", reason: "runtime_not_configured" } };
  }
  reset(_ctx: ModifierContext) {
    void _ctx;
  }
}
