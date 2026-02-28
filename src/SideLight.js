import { Mesh } from "three";
import { Stuff } from "./Stuff";
import { geo, mat, cm1 } from "./common";

export class SideLight {
  constructor(parameters) {
    this.name = parameters.name || "";
    this.x = parameters.x || 0;
    this.y = parameters.y || 0;
    this.z = parameters.z || 0;

    const container = parameters.container || cm1.scene;

    this.geometry = geo.sideLight;
    this.material = mat.sideLight;

    this.mesh = new Mesh(this.geometry, this.material);
    this.mesh.position.set(this.x, this.y, this.z);

    container.add(this.mesh);
  }
}
