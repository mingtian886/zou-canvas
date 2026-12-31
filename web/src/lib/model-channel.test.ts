import assert from "node:assert/strict";
import test from "node:test";
import { directAIProviderForProtocol, modelChannelDefaultBaseUrls, modelChannelProtocolOptions, presetChannelCards } from "./model-channel";

test("built-in protocol options retain both settings panels' labels and order", () => {
    assert.deepEqual(modelChannelProtocolOptions, [
        { label: "OpenAI", value: "openai" },
        { label: "Gemini", value: "gemini" },
        { label: "Grok2API", value: "grok2api" },
        { label: "MiniMax & METASO", value: "minimax" },
        { label: "UCloud", value: "ucloud" },
        { label: "APIMart", value: "apimart" },
        { label: "TokenDance", value: "tokendance" },
        { label: "RunningHub", value: "runninghub" },
        { label: "ComfyUI", value: "comfyui" },
        { label: "AutoDL", value: "autodl" },
        { label: "火山方舟", value: "ark" },
        { label: "MiMo", value: "mimo" },
    ]);
});

test("built-in protocols retain all existing default URLs", () => {
    assert.deepEqual(modelChannelDefaultBaseUrls, {
        openai: "https://api.openai.com",
        gemini: "https://generativelanguage.googleapis.com",
        grok2api: "",
        minimax: "https://metaso.cn/api/minimax",
        ucloud: "https://cp.compshare.cn",
        apimart: "https://api.apimart.ai",
        runninghub: "https://www.runninghub.cn",
        comfyui: "",
        autodl: "https://autodl.art",
        ark: "https://ark.cn-beijing.volces.com/api/v3",
        mimo: "https://api.xiaomimimo.com",
        tokendance: "https://tokendance.space/gateway",
    });
});

test("channel presets keep OpenAI-compatible endpoints without referral links", () => {
    const endpoints = presetChannelCards.filter(({ id }) => id === "88api" || id === "grooroute");
    assert.deepEqual(endpoints.map(({ protocol, baseUrl }) => [protocol, baseUrl]), [
        ["openai", "https://88api.net"],
        ["openai", "https://grooroute.com"],
    ]);
    for (const card of presetChannelCards) {
        assert.equal("apiKeyUrl" in card, false);
        assert.ok(modelChannelProtocolOptions.some(({ value }) => value === card.protocol));
    }
});

test("public parameter translation eligibility keeps exact protocol matching", () => {
    assert.equal(directAIProviderForProtocol("apimart"), "apimart");
    assert.equal(directAIProviderForProtocol("autodl"), "autodl");
    assert.equal(directAIProviderForProtocol("ark"), "ark");
    assert.equal(directAIProviderForProtocol("tokendance"), "tokendance");
    for (const protocol of ["openai", "gemini", "grok2api", "minimax", "mimo", "APIMart", "ARK", " ark ", "", "unknown"]) {
        assert.equal(directAIProviderForProtocol(protocol), null, protocol);
    }
});
