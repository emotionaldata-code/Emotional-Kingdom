import { GameVector2D } from "../Entity/2d/GameVector2D";

export class InputHandler {
    keys: Set<string> = new Set();
    mouse = {
        x: 0,
        y: 0,
        dx: 0,
        dy: 0,
        isPressed: false
    };

    constructor() {
        window.addEventListener('keydown', (e) => this.keys.add(e.key.toLowerCase()));
        window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));

        window.addEventListener('mousedown', () => this.mouse.isPressed = true);
        window.addEventListener('mouseup', () => this.mouse.isPressed = false);

        window.addEventListener('mousemove', (e) => {
            this.mouse.dx = e.clientX - this.mouse.x;
            this.mouse.dy = e.clientY - this.mouse.y;
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    /**
     * Resets deltas should be called at the end of each frame
     */
    resetDeltas() {
        this.mouse.dx = 0;
        this.mouse.dy = 0;
    }

    isKeyDown(key: string): boolean {
        return this.keys.has(key.toLowerCase());
    }
}
