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
        public setupMoves: SequentialCommandGroup[],
        public mainMove: Command,
        public noReverse: boolean = false,
    ) {
        console.log("main")
        super([
            new ParallelCommandGroup(setupMoves),
            mainMove,
            new ParallelCommandGroup(
                setupMoves
                    .map(
                        (command) => (!noReverse ? command.reverse() : command),
                        // .then(new RotateToStartCommand(command.robotId)), // TODO have rotatetostart at end of pathmat
                    )
                    .reverse(),
            ),

            new ParallelCommandGroup(
                setupMoves.map(
                    (command) =>
                        new CenterCommand(
                            ([...command.requirements][0]),
                        ),
                ),
            ),
        ]);
    }
}
