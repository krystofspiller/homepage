import { atom } from "nanostores"
import { z } from "zod"

const EasterEggs = z.enum(["NORTH_AMERICA", "TRAMPOLINE", "OIIA"])
type EasterEgg = z.infer<typeof EasterEggs>

const easterEggCounter = atom<EasterEgg[]>([])
const usesSideNavigable = atom<boolean>(false)

export { EasterEggs, easterEggCounter, usesSideNavigable }
