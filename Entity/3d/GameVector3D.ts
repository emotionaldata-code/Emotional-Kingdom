export class GameVector3D {
    x: number
    y: number
    z: number

    constructor(x: number, y: number, z: number) {
        this.x = x
        this.y = y
        this.z = z
    }

    move(x: number, y: number, z: number) {
        this.x += x
        this.y += y
        this.z += z
    }

    fade() {
        this.z += 0.01
    }

    rotate_xy(angle: number, center: GameVector3D) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        const x = this.x - center.x;
        const y = this.y - center.y;
        this.x = (x * c - y * s) + center.x;
        this.y = (x * s + y * c) + center.y;
    }

    rotate_xz(angle: number, center: GameVector3D) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        const x = this.x - center.x;
        const z = this.z - center.z;
        this.x = (x * c - z * s) + center.x;
        this.z = (x * s + z * c) + center.z;
    }

    rotate_yz(angle: number, center: GameVector3D) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        const y = this.y - center.y;
        const z = this.z - center.z;
        this.y = (y * c - z * s) + center.y;
        this.z = (y * s + z * c) + center.z;
    }

}