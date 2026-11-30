import { describe, it } from "vitest";
import { tw } from "./tw.ts";

describe.concurrent("tw", async () => {
    describe.concurrent(
        "the tag function should return the passed template string unaltered",
        async () => {
            it.concurrent(
                'should not alter a single "class" template literal',
                async ({ expect }) => {
                    // Arrange
                    const expected = "Test_Test_Test";

                    // Act
                    const result = tw`Test_Test_Test`;

                    // Assert
                    expect(result).toEqual(expected);
                },
            );

            it.concurrent(
                'should not alter a multiple "class" template literal',
                async ({ expect }) => {
                    // Arrange
                    const expected = "TestOne TestTwo TestThree";

                    // Act
                    const result = tw`TestOne TestTwo TestThree`;

                    // Assert
                    expect(result).toEqual(expected);
                },
            );

            it.concurrent(
                "should not alter single inserted string values",
                async ({ expect }) => {
                    // Arrange
                    const stringOne = "stringOne";
                    const expected = "stringOne";

                    // Act
                    const result = tw`${stringOne}`;

                    // Assert
                    expect(result).toEqual(expected);
                },
            );

            it.concurrent(
                "should not alter multiple inserted string values",
                async ({ expect }) => {
                    // Arrange
                    const stringOne = "stringOne";
                    const stringTwo = "stringTwo";
                    const stringThree = "stringThree";
                    const expected = "stringOnestringTwostringThree";

                    // Act
                    const result = tw`${stringOne}${stringTwo}${stringThree}`;

                    // Assert
                    expect(result).toEqual(expected);
                },
            );

            it.concurrent(
                "should not alter mixed, single inserted string values",
                async ({ expect }) => {
                    // Arrange
                    const stringOne = "stringOne";
                    const expected = "TestOne stringOne TestTwo TestThree";

                    // Act
                    const result = tw`TestOne ${stringOne} TestTwo TestThree`;

                    // Assert
                    expect(result).toEqual(expected);
                },
            );

            it.concurrent(
                "should not alter mixed multiple inserted string values",
                async ({ expect }) => {
                    // Arrange
                    const stringOne = "stringOne";
                    const stringTwo = "stringTwo";
                    const expected =
                        "TestOne stringOne TestTwo stringTwo TestThree";

                    // Act
                    const result = tw`TestOne ${stringOne} TestTwo ${stringTwo} TestThree`;

                    // Assert
                    expect(result).toEqual(expected);
                },
            );
        },
    );
});
