export class GameVector2D {
    x: number
    y: number

    constructor(x: number, y: number) {
        this.x = x
        this.y = y
    }

    rotate(angle: number, center: GameVector2D) {
        const x = this.x - center.x
        const y = this.y - center.y
        this.x = (x * Math.cos(angle) - y * Math.sin(angle)) + center.x
        this.y = (x * Math.sin(angle) + y * Math.cos(angle)) + center.y
    }
}