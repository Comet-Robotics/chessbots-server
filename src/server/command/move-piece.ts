import { type Robot } from "../robot/robot";
import type { Command } from "./command";
import { ParallelCommandGroup, SequentialCommandGroup } from "./command";
import { CenterCommand } from "./command";
/**
 * Executes a set of setupMoves in parallel, followed by a mainMove.
 * The setupMoves are automatically undone afterwards.
 */
export class MovePiece extends SequentialCommandGroup {
    constructor(
        public setupMoves: ParallelCommandGroup,
        public mainMove: Command,
        public noReverse: boolean = false,
    ) {
        console.log("main")
        super([
            new ParallelCommandGroup(
                setupMoves.commands.map(
                    (command) =>
                        Array.from(command.requirements()).map((req) => new CenterCommand(req))
                ).flat(),
            ),
            setupMoves,
            mainMove,
            setupMoves.reverse(),

            
        ]);
    }
}
