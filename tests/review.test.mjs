import test from "node:test";
import assert from "node:assert/strict";
import { reviewEmail, reviewMessage, websiteAddress } from "../src/lib/review.ts";

test("accepts bare domains, Irish names and full website addresses", () => {
  assert.equal(websiteAddress(" Example.ie "), "https://example.ie/");
  assert.equal(websiteAddress("https://www.example.ie/repairs"), "https://www.example.ie/repairs");
  assert.equal(websiteAddress("http://example.ie"), "http://example.ie/");
  assert.equal(websiteAddress("áit.ie"), new URL("https://áit.ie/").href);
});

test("excludes tracking, credentials and malformed input", () => {
  assert.equal(websiteAddress("https://example.ie/roof?session=abc#name"), "https://example.ie/roof");
  for (const raw of ["", "hi", "not a domain", "https://user:pass@example.ie", "example..ie", "test@example.com", "ftp://example.ie", "javascript:alert(1)", "file:///test.ie"]) {
    assert.equal(websiteAddress(raw), null, raw);
  }
});

test("a draft only targets the site owner, with entered text confined to the body", () => {
  const { body, href } = reviewMessage("https://test.ie/a&b", "jane+review@example.com");
  const url = new URL(href);
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, reviewEmail);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.equal(url.searchParams.get("body"), body);
  assert.match(body, /jane\+review@example.com/);
});
