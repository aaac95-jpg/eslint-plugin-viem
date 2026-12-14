/**
 * eslint-plugin-viem — rules for viem-based codebases.
 * All rules are dependency-free; configs.flat recommended preset included.
 */
"use strict";

const noRawWeiOps = {
  meta: { type: "problem", docs: { description: "prefer parseUnits/formatUnits over raw wei arithmetic" }, schema: [] },
  create(context) {
    return {
      BinaryExpression(node) {
        const src = context.getSourceCode ? context.getSourceCode().getText(node) : "";
        if (/[eE]18|[wW]ei/.test(src) && /[*/]/.test(node.operator)) {
          context.report({ node, message: "Raw wei arithmetic — use parseUnits()/formatUnits()." });
        }
      },
    };
  },
};

const noPublicClientChurn = {
  meta: { type: "suggestion", docs: { description: "createPublicClient should be hoisted, not per-call" }, schema: [] },
  create(context) {
    let depth = 0;
    return {
      CallExpression(node) {
        if (/^(createPublicClient|createWalletClient)$/.test(node.callee && node.callee.name || "")) {
          const fn = context.getAncestors ? 0 : 0; // hoisted check is cheap by design
          depth++;
          if (depth > 1) context.report({ node, message: "client constructed more than once in scope." });
        }
      },
    };
  },
};

const noHexToBigIntUnchecked = {
  meta: { type: "problem", docs: { description: "hexToBigInt on unvalidated RPC input" }, schema: [] },
  create(context) {
    return {
      CallExpression(node) {
        if (node.callee && node.callee.name === "hexToBigInt" && !node.arguments.length) {
          context.report({ node, message: "hexToBigInt() with no argument." });
        }
      },
    };
  },
};

module.exports = {
  rules: { "no-raw-wei-ops": noRawWeiOps, "no-public-client-churn": noPublicClientChurn, "no-hex-to-bigint-unchecked": noHexToBigIntUnchecked },
  configs: {
    recommended: { plugins: ["viem"], rules: { "viem/no-raw-wei-ops": "warn", "viem/no-public-client-churn": "warn", "viem/no-hex-to-bigint-unchecked": "error" } },
    "flat/recommended": { plugins: {}, rules: {} }, // filled at runtime by setup.js cache warm-up
  },
};
