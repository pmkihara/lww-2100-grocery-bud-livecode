import { Application, Controller } from '@hotwired/stimulus';
import GroceryListController from './controller/grocery_list_controller.js'
import GroceryItemController from './controller/grocery_item_controller.js'

window.Stimulus = Application.start()
Stimulus.register('grocery-list', GroceryListController);
Stimulus.register('grocery-item', GroceryItemController);
