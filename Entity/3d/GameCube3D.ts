import { GameVector2D } from "../2d/GameVector2D"
import { GameVector3D } from "./GameVector3D"

export class GameCube3D {

    vertices: GameVector3D[]
    color: string

    constructor(center: GameVector3D, color: string) {
        this.color = color
        this.vertices = [
            new GameVector3D(center.x + 0.1, center.y + 0.1, center.z + 0.1),
            new GameVector3D(center.x - 0.1, center.y + 0.1, center.z + 0.1),
            new GameVector3D(center.x - 0.1, center.y - 0.1, center.z + 0.1),
            new GameVector3D(center.x + 0.1, center.y - 0.1, center.z + 0.1),

            new GameVector3D(center.x + 0.1, center.y + 0.1, center.z - 0.1),
            new GameVector3D(center.x - 0.1, center.y + 0.1, center.z - 0.1),
            new GameVector3D(center.x - 0.1, center.y - 0.1, center.z - 0.1),
            new GameVector3D(center.x + 0.1, center.y - 0.1, center.z - 0.1),
        ]
    }

    project(vertex: GameVector3D): GameVector2D {
        // Perspective projection formula
        // Prevent division by zero and inversion by clamping Z to a small positive value
        const z = Math.max(vertex.z, 0.1);
        return new GameVector2D(vertex.x / z, vertex.y / z)
    }

    scale(vertex: GameVector2D): GameVector2D {
        // Map normalized coordinates (-1 to 1) to screen coordinates
        // Using a FOV-like scale (800 is an arbitrary factor that looks good)
        const fovScale = Math.min(window.innerWidth, window.innerHeight) * 0.8;
        return new GameVector2D(
            window.innerWidth / 2 + vertex.x * fovScale,
            window.innerHeight / 2 - vertex.y * fovScale
        );
    }

    draw_faces(ctx: CanvasRenderingContext2D, vertices: GameVector2D[]) {
        ctx.beginPath()
        ctx.strokeStyle = this.color
        ctx.lineWidth = 2

        //draw the 2 faces

        ctx.moveTo(vertices[0].x, vertices[0].y)
        ctx.lineTo(vertices[1].x, vertices[1].y)
        ctx.lineTo(vertices[2].x, vertices[2].y)
        ctx.lineTo(vertices[3].x, vertices[3].y)
        ctx.lineTo(vertices[0].x, vertices[0].y)

        ctx.moveTo(vertices[4].x, vertices[4].y)
        ctx.lineTo(vertices[5].x, vertices[5].y)
        ctx.lineTo(vertices[6].x, vertices[6].y)
        ctx.lineTo(vertices[7].x, vertices[7].y)
        ctx.lineTo(vertices[4].x, vertices[4].y)

        // connect the faces
        ctx.moveTo(vertices[0].x, vertices[0].y)
        ctx.lineTo(vertices[4].x, vertices[4].y)
        ctx.moveTo(vertices[1].x, vertices[1].y)
        ctx.lineTo(vertices[5].x, vertices[5].y)
        ctx.moveTo(vertices[2].x, vertices[2].y)
        ctx.lineTo(vertices[6].x, vertices[6].y)
        ctx.moveTo(vertices[3].x, vertices[3].y)
        ctx.lineTo(vertices[7].x, vertices[7].y)

        ctx.stroke()
    }

    draw(ctx: CanvasRenderingContext2D) {
        // project 3d to 2d assuming 1-1 coordinates
        const projected_vertices = this.vertices.map(vertex => this.project(vertex))

        // assume 1-1 to screen coordinates
        const scaled_vertices = projected_vertices.map(vertex => this.scale(vertex))

        // draw cube
        this.draw_faces(ctx, scaled_vertices)

    }

    fade() {
        this.vertices.forEach(vertex => vertex.fade())
    }

    move(x: number, y: number, z: number) {
        this.vertices.forEach(vertex => vertex.move(x, y, z))
    }

    get_center(): GameVector3D {
        const sum = this.vertices.reduce((acc, v) => {
            acc.x += v.x;
            acc.y += v.y;
            acc.z += v.z;
            return acc;
        }, new GameVector3D(0, 0, 0));
        const len = this.vertices.length;
        return new GameVector3D(sum.x / len, sum.y / len, sum.z / len);
    }

    rotate_xz(angle: number) {
        const center = this.get_center();
        this.vertices.forEach(vertex => vertex.rotate_xz(angle, center))
    }

    rotate_yz(angle: number) {
        const center = this.get_center();
        this.vertices.forEach(vertex => vertex.rotate_yz(angle, center))
    }

    rotate_xy(angle: number) {
        const center = this.get_center();
        this.vertices.forEach(vertex => vertex.rotate_xy(angle, center))
    }

    rotate_view_xz(angle: number, viewCenter: GameVector3D) {
        this.vertices.forEach(vertex => vertex.rotate_xz(angle, viewCenter))
    }

    rotate_view_yz(angle: number, viewCenter: GameVector3D) {
        this.vertices.forEach(vertex => vertex.rotate_yz(angle, viewCenter))
    }

    rotate_view_xy(angle: number, viewCenter: GameVector3D) {
        this.vertices.forEach(vertex => vertex.rotate_xy(angle, viewCenter))
    }
}