import test from "node:test";
import assert from "node:assert/strict";
import { customMessage, enquiryLink, projectMessage, reviewEmail, reviewMessage, validReplyEmail, websiteAddress } from "../src/lib/review.ts";

test("custom email is independent of the business package, with or without a site", () => {
  for (const site of [null, "https://example.ie/"]) {
    const { body, href } = customMessage("Portfolio & photos", "jane@example.com", site);
    const url = new URL(href);
    assert.equal(href.split("&body=")[0], enquiryLink("custom"));
    assert.equal(url.searchParams.get("subject"), "Custom project enquiry");
    assert.equal(url.searchParams.get("body"), body);
    assert.match(body, /Portfolio & photos/);
    assert.equal(body.includes("Current website: https:\/\/example.ie/"), !!site);
    assert.doesNotMatch(body, /Local Enquiry System|plan|business|€/);
  }
});

test("reply addresses require a complete domain and accept aliases", () => {
  for (const address of ["a@example.ie", "info+jobs@north-dublin.co.uk", "o'brien@example.com"]) {
    assert.equal(validReplyEmail(address), true, address);
  }
  for (const address of ["user@company", "a@.ie", "a@b..ie", "a..b@test.ie", "a@-test.ie", "a@@test.ie", "a@b.ie\n"]) {
    assert.equal(validReplyEmail(address), false, address);
  }
});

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

test("the project enquiry works without an existing site and keeps the package subject", () => {
  const { body, href } = projectMessage("Plumbing & heating\nDublin", "jane@example.com", null);
  const url = new URL(href);
  assert.equal(url.pathname, reviewEmail);
  assert.equal(url.searchParams.get("subject"), "The Local Enquiry System · Project enquiry");
  assert.equal(url.searchParams.get("body"), body);
  assert.ok(body.includes("The Local Enquiry System"));
  assert.match(body, /Plumbing & heating\r\nDublin/);
  assert.match(body, /jane@example.com/);
  assert.doesNotMatch(body, /Current website|video review/);
  assert.equal(href.split("&body=")[0], enquiryLink("project"));
  assert.equal(new URL(enquiryLink("review")).searchParams.get("subject"), "Free website review");
});

test("a project draft includes the optional URL without letting form text add mail fields", () => {
  const { body, href } = projectMessage("Repairs &cc=other@example.com", "jane@example.com", "https://example.ie/");
  const url = new URL(href);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.equal(url.searchParams.get("body"), body);
  assert.ok(body.includes("https://example.ie/"));
});

test("selected plan survives both email fallbacks and stays optional", () => {
  for (const plan of ["Build", "Care", "Growth"]) {
    assert.ok(new URL(enquiryLink("project", plan)).searchParams.get("subject").includes(plan));
    const draft = projectMessage("Joinery", "test@example.com", null, plan);
    assert.ok(draft.body.includes(`the ${plan} plan`));
    assert.equal(new URL(draft.href).searchParams.get("body"), draft.body);
  }
  assert.doesNotMatch(projectMessage("Joinery", "test@example.com", null).body, /plan/);
});
