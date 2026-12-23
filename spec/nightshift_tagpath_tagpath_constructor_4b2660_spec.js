"use strict";

import TagPath from "../src/v6/TagPath.js";

describe("TagPath.constructor", function () {
    it("should parse simple tag path", function () {
        const tagPath = new TagPath("a b c");
        expect(tagPath.stack.length).toBe(3);
        expect(tagPath.stack[0].name).toBe("a");
        expect(tagPath.stack[1].name).toBe("b");
        expect(tagPath.stack[2].name).toBe("c");
    });

    it("should parse tag path with attributes", function () {
        const tagPath = new TagPath("a[a] b[b]");
        expect(tagPath.stack.length).toBe(2);
        expect(tagPath.stack[0].name).toBe("a");
        expect(tagPath.stack[0].attrName).toBe("a");
        expect(tagPath.stack[0].attrVal).toBe("");
        expect(tagPath.stack[1].name).toBe("b");
        expect(tagPath.stack[1].attrName).toBe("b");
        expect(tagPath.stack[1].attrVal).toBe("");
    });

    it("should parse tag path with quoted attributes", function () {
        const tagPath = new TagPath("a[a='value'] b[b=\"test\"]");
        expect(tagPath.stack.length).toBe(2);
        expect(tagPath.stack[0].name).toBe("a");
        expect(tagPath.stack[0].attrName).toBe("a");
        expect(tagPath.stack[0].attrVal).toBe("value");
        expect(tagPath.stack[1].name).toBe("b");
        expect(tagPath.stack[1].attrName).toBe("b");
        expect(tagPath.stack[1].attrVal).toBe("test");
    });

    it("should parse tag path with mixed tags and attributes", function () {
        const tagPath = new TagPath("a b[b] c");
        expect(tagPath.stack.length).toBe(3);
        expect(tagPath.stack[0].name).toBe("a");
        expect(tagPath.stack[1].name).toBe("b");
        expect(tagPath.stack[1].attrName).toBe("b");
        expect(tagPath.stack[1].attrVal).toBe("");
        expect(tagPath.stack[2].name).toBe("c");
    });

    it("should handle empty tag path", function () {
        const tagPath = new TagPath("");
        expect(tagPath.stack.length).toBe(0);
    });

    it("should handle single tag", function () {
        const tagPath = new TagPath("a");
        expect(tagPath.stack.length).toBe(1);
        expect(tagPath.stack[0].name).toBe("a");
    });

    it("should handle tag with space in attribute value", function () {
        const tagPath = new TagPath("a[a='value with spaces']");
        expect(tagPath.stack.length).toBe(1);
        expect(tagPath.stack[0].name).toBe("a");
        expect(tagPath.stack[0].attrName).toBe("a");
        expect(tagPath.stack[0].attrVal).toBe("value with spaces");
    });

    it("should handle complex tag path", function () {
        const tagPath = new TagPath("a[a] b[b='test'] c c[d]");
        expect(tagPath.stack.length).toBe(4);
        expect(tagPath.stack[0].name).toBe("a");
        expect(tagPath.stack[0].attrName).toBe("a");
        expect(tagPath.stack[0].attrVal).toBe("");
        expect(tagPath.stack[1].name).toBe("b");
        expect(tagPath.stack[1].attrName).toBe("b");
        expect(tagPath.stack[1].attrVal).toBe("test");
        expect(tagPath.stack[2].name).toBe("c");
        expect(tagPath.stack[3].name).toBe("c");
        expect(tagPath.stack[3].attrName).toBe("d");
        expect(tagPath.stack[3].attrVal).toBe("");
    });
});