"use strict";

import boolParser from "../src/v6/valueParsers/booleanParser.js";

describe("boolParser.parse", function () {
    it("should parse boolean values correctly with default lists", function () {
        const parser = new boolParser();
        
        // Test true values
        expect(parser.parse("true")).toBe(true);
        expect(parser.parse("TRUE")).toBe(true);
        expect(parser.parse("True")).toBe(true);
        
        // Test false values
        expect(parser.parse("false")).toBe(false);
        expect(parser.parse("FALSE")).toBe(false);
        expect(parser.parse("False")).toBe(false);
        
        // Test non-boolean strings should return as-is
        expect(parser.parse("yes")).toBe("yes");
        expect(parser.parse("no")).toBe("no");
        
        // Test non-string values should return as-is
        expect(parser.parse(1)).toBe(1);
        expect(parser.parse(0)).toBe(0);
        expect(parser.parse(null)).toBe(null);
        expect(parser.parse(undefined)).toBe(undefined);
    });
    
    it("should parse boolean values correctly with custom trueList and falseList", function () {
        const parser = new boolParser(["yes", "1", "on"], ["no", "0", "off"]);
        
        // Test custom true values
        expect(parser.parse("yes")).toBe(true);
        expect(parser.parse("YES")).toBe(true);
        expect(parser.parse("1")).toBe(true);
        expect(parser.parse("ON")).toBe(true);
        
        // Test custom false values
        expect(parser.parse("no")).toBe(false);
        expect(parser.parse("NO")).toBe(false);
        expect(parser.parse("0")).toBe(false);
        expect(parser.parse("OFF")).toBe(false);
        
        // Test that default values are not recognized
        expect(parser.parse("true")).toBe("true");
        expect(parser.parse("false")).toBe("false");
    });
    
    it("should return values as-is when not strings", function () {
        const parser = new boolParser();
        
        // Non-string values should be returned unchanged
        expect(parser.parse(true)).toBe(true);
        expect(parser.parse(false)).toBe(false);
        expect(parser.parse(42)).toBe(42);
        expect(parser.parse(null)).toBe(null);
        expect(parser.parse(undefined)).toBe(undefined);
        expect(parser.parse({})).toEqual({});
    });
});