import { Mesh } from "three";
import { Stuff } from "./Stuff";
import { geo, mat, cm1 } from "./common";

export class Floor extends Stuff {
  constructor(parameters) {
    super(parameters);

    this.geometry = geo.floor;
    this.material = mat.floor;

    this.mesh = new Mesh(this.geometry, this.material);
    this.mesh.position.set(this.x, this.y, this.z);
    this.mesh.receiveShadow = true;

    cm1.scene.add(this.mesh);
  }
}
