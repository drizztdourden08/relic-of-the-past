<!-- @layer docs @kind doc -->
# Timer Widget

A stopwatch for timing a run or a segment by hand.

- **Start** runs the clock, and **Stop** holds it. **Start** again goes on from the held time.
- **Reset** puts it back to zero and leaves it stopped.
- The clock shows hours, minutes, seconds and tenths.

The timer keeps running while its widget is closed or behind another one, and it works with no game
running. The time is not saved: closing the app clears it.

> The state is in `apps/desktop/src/stores/timer-store/`, the widget in
> `apps/desktop/src/views/TimerWidget/`.
