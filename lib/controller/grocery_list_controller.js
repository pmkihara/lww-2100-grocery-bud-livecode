import { Controller } from '@hotwired/stimulus';

export default class extends Controller {

  static targets =['input', 'list'];

  add(event) {
    event.preventDefault();
    const inputValue = this.inputTarget.value;
    this.inputTarget.value = "";
    this.listTarget.insertAdjacentHTML(
      "beforeend",
      `<li class="list-group-item d-flex justify-content-between" data-controller='grocery-item'>
      <div data-grocery-item-target="itemName">${inputValue}</div>
      <input type="text" class="form-control d-none" data-grocery-item-target="input" value="${inputValue}">
      <button type="button" class="btn btn-sm btn-light d-none" data-grocery-item-target="saveBtn" data-action="click->grocery-item#save">Save</button>
      <div data-grocery-item-target="controls">
          <button type="button" class="btn btn-outline-secondary btn-sm" data-action="click->grocery-item#showForm">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" data-action="click->grocery-item#remove">Remove</button>
        </div>
      </li>`
    );
  }

}
