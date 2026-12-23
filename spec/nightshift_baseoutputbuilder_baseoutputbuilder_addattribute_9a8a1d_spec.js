"use strict";

import BaseOutputBuilder from "../src/v6/OutputBuilders/BaseOutputBuilder.js";

describe("BaseOutputBuilder.addAttribute", function () {
    it("should handle attribute with onAttribute option", function () {
        // Create a mock builder with onAttribute option
        const builder = new BaseOutputBuilder();
        builder.options = {
            onAttribute: (name, value, tagName) => {
                return { name: "processed_" + name, value: value + "_processed" };
            }
        };
        builder.attributes = {};
        
        // Call addAttribute
        builder.addAttribute("testAttr", "testValue");
        
        // Verify the attribute was processed correctly
        expect(builder.attributes).toEqual({ "processed_testAttr": "testValue_processed" });
    });

    it("should handle attribute without onAttribute option", function () {
        // Create a mock builder with attributes options
        const builder = new BaseOutputBuilder();
        builder.options = {
            attributes: {
                prefix: "attr_",
                suffix: "_end",
                valueParsers: []
            }
        };
        builder.attributes = {};
        builder.tagName = "testTag";
        
        // Call addAttribute
        builder.addAttribute("testAttr", "testValue");
        
        // Verify the attribute was processed correctly with prefix and suffix
        expect(builder.attributes).toEqual({ "attr_testAttr_end": "testValue" });
    });

    it("should handle attribute parsing with value parsers", function () {
        // Create a mock builder with attributes options and value parsers
        const builder = new BaseOutputBuilder();
        builder.options = {
            attributes: {
                prefix: "",
                suffix: "",
                valueParsers: [
                    {
                        parse: (val) => {
                            return val.toUpperCase();
                        }
                    }
                ]
            }
        };
        builder.attributes = {};
        
        // Call addAttribute
        builder.addAttribute("testAttr", "testValue");
        
        // Verify the attribute was parsed correctly
        expect(builder.attributes).toEqual({ "testAttr": "TESTVALUE" });
    });

    it("should handle attribute with registered parsers", function () {
        // Create a mock builder with registered parsers
        const builder = new BaseOutputBuilder();
        builder.registeredParsers = {
            upperCase: {
                parse: (val) => val.toUpperCase()
            }
        };
        builder.options = {
            attributes: {
                prefix: "",
                suffix: "",
                valueParsers: ["upperCase"]
            }
        };
        builder.attributes = {};
        
        // Call addAttribute
        builder.addAttribute("testAttr", "testValue");
        
        // Verify the attribute was parsed correctly using registered parser
        expect(builder.attributes).toEqual({ "testAttr": "TESTVALUE" });
    });

    it("should handle attribute when onAttribute returns null/undefined", function () {
        // Create a mock builder with onAttribute option that returns null
        const builder = new BaseOutputBuilder();
        builder.options = {
            onAttribute: (name, value, tagName) => {
                return null; // or undefined
            }
        };
        builder.attributes = {};
        
        // Call addAttribute
        builder.addAttribute("testAttr", "testValue");
        
        // Verify no attribute was added since onAttribute returned null
        expect(builder.attributes).toEqual({});
    });
});