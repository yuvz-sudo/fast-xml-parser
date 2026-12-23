"use strict";

import StringSource from "../src/v6/inputSource/StringSource.js";

describe("StringSource.readFromBuffer", function () {
    it("should read a single character when n=1", function () {
        const source = new StringSource("hello world");
        const result = source.readFromBuffer(1, false);
        expect(result).toBe("h");
        // startIndex should not be updated when updateIndex is false
        expect(source.startIndex).toBe(0);
    });

    it("should read multiple characters when n>1", function () {
        const source = new StringSource("hello world");
        const result = source.readFromBuffer(5, false);
        expect(result).toBe("hello");
        // startIndex should not be updated when updateIndex is false
        expect(source.startIndex).toBe(0);
    });

    it("should read a single character and update index when updateIndex=true", function () {
        const source = new StringSource("hello world");
        const result = source.readFromBuffer(1, true);
        expect(result).toBe("h");
        // startIndex should be updated when updateIndex is true
        expect(source.startIndex).toBe(1);
    });

    it("should read multiple characters and update index when updateIndex=true", function () {
        const source = new StringSource("hello world");
        const result = source.readFromBuffer(5, true);
        expect(result).toBe("hello");
        // startIndex should be updated when updateIndex is true
        expect(source.startIndex).toBe(5);
    });

    it("should read from the current index position", function () {
        const source = new StringSource("hello world");
        // Move startIndex to position 6
        source.updateBufferBoundary(6);
        const result = source.readFromBuffer(5, false);
        expect(result).toBe("world");
        // startIndex should not be updated when updateIndex is false
        expect(source.startIndex).toBe(6);
    });

    it("should handle reading from the end of buffer", function () {
        const source = new StringSource("hello");
        // Move startIndex to position 3
        source.updateBufferBoundary(3);
        const result = source.readFromBuffer(2, false);
        expect(result).toBe("lo");
        // startIndex should not be updated when updateIndex is false
        expect(source.startIndex).toBe(3);
    });
});