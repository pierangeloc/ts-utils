import * as Command from "@effect/cli/Command"
import {Effect, Console} from "effect";
import {FileSystem} from "@effect/platform";
import {Args} from "@effect/cli";

const inputFile = Args.text({name: "input"})
const outputFile = Args.text({name: "output"})

const command = Command.make("Json2Csv", {inputFile, outputFile}, ({
                                                                     inputFile,
                                                                     outputFile
                                                                   }) => program(inputFile, outputFile))


const parseJsonArray = (jsonString: string) =>
  Effect.try(() => {
    const parsed = JSON.parse(jsonString)
    if (!Array.isArray(parsed)) {
      throw new Error("Expected an array")
    }
    return parsed as unknown[]
  })


const recordToCsv: (record: Record<string, unknown>) => string = record => {
  return Object.entries(record).map(([key, value]) => `"${value}"`).join(",")
}

const recordToHeader: (record: Record<string, unknown>) => string = record => Object.keys(record).join(",")
const program = (fromJson: string, toCsv: string) =>
  Effect.gen(function* () {
    const fs = yield* FileSystem.FileSystem
    const jsonRaw = yield* fs.readFileString(fromJson, "utf8")
    const jsonParsed = yield* parseJsonArray(jsonRaw)
    const asRecords = jsonParsed.map(js => {
        const obj: Record<string, unknown> = js
        return obj
      }
    )
    const header = recordToHeader(asRecords[0])
    const asCsv = ([...[header], ...asRecords.map(recordToCsv)]).join("\n")
    yield* fs.writeFileString(toCsv, asCsv)

    yield* Console.log("output successfully written")
  })


export const run = Command.run(command, {
  name: "Json2CSV",
  version: "0.0.0"
})
