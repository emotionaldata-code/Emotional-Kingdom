import { GameVector2D } from "./GameVector2D"

export class GamePolygon {
    vertices: GameVector2D[]
    color: string

    constructor(color: string, vertices: GameVector2D[]) {
        this.color = color
        this.vertices = vertices
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.strokeStyle = this.color
        ctx.lineWidth = 2
        ctx.beginPath()
        for (const vertex of this.vertices) {
            ctx.lineTo(vertex.x, vertex.y)
        }
        ctx.lineTo(this.vertices[0].x, this.vertices[0].y)
        ctx.stroke()
    }

    move(x: number, y: number) {
        for (const vertex of this.vertices) {
            vertex.x += x
            vertex.y += y
        }
    }

    rotate(angle: number) {
        let cx = 0
        let cy = 0
        this.vertices.forEach(vertex => {
            cx += vertex.x
            cy += vertex.y
        })
        cx /= this.vertices.length
        cy /= this.vertices.length
        let center = new GameVector2D(cx, cy)
        for (const vertex of this.vertices) {
            vertex.rotate(angle, center)
        }
    }

    isColliding(other: GamePolygon): boolean {
        return false
    }

}