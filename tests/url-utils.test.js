import test from "node:test";
import assert from "node:assert/strict";
import { isDirectMp4Url, getSafeFilename } from "../src/url-utils.js";

test("accepts secure direct MP4 URLs", () => {
  const result = isDirectMp4Url("https://cdn.example.com/media/video.mp4?token=abc");
  assert.equal(result.valid, true);
  assert.equal(result.url.hostname, "cdn.example.com");
});

test("accepts uppercase MP4 extension", () => {
  assert.equal(isDirectMp4Url("https://cdn.example.com/VIDEO.MP4").valid, true);
});

test("rejects invalid URLs and unsupported protocols", () => {
  assert.equal(isDirectMp4Url("not a url").valid, false);
  assert.equal(isDirectMp4Url("javascript:alert(1)").valid, false);
  assert.equal(isDirectMp4Url("ftp://cdn.example.com/video.mp4").valid, false);
});

test("rejects pages and non-MP4 files", () => {
  assert.equal(isDirectMp4Url("https://youtube.com/watch?v=123").valid, false);
  assert.equal(isDirectMp4Url("https://cdn.example.com/video.webm").valid, false);
});

test("creates a safe filename from the URL", () => {
  assert.equal(getSafeFilename(new URL("https://cdn.example.com/folder/my%20video.mp4")), "my video.mp4");
  assert.equal(getSafeFilename(new URL("https://cdn.example.com/a%3Fb.mp4")), "a_b.mp4");
});