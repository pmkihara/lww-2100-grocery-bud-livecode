import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["input", "saveBtn", "controls", "itemName"];

  remove() {
    this.element.remove();
  }

  showForm() {
    this.inputTarget.classList.remove("d-none");
    this.saveBtnTarget.classList.remove("d-none");
    this.controlsTarget.classList.add("d-none");
    this.itemNameTarget.classList.add("d-none");
  }

  save() {
    this.itemNameTarget.innerText = this.inputTarget.value;
    this.inputTarget.classList.add("d-none");
    this.saveBtnTarget.classList.add("d-none");
    this.controlsTarget.classList.remove("d-none");
    this.itemNameTarget.classList.remove("d-none");
  }
}
