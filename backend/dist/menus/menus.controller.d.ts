import { MenusService } from './menus.service';
export declare class MenusController {
    private svc;
    constructor(svc: MenusService);
    getMenu(rid: string, cat?: string, showAll?: string): any;
    addItem(rid: string, body: any): Promise<any>;
    updateItem(rid: string, id: string, body: any): Promise<any>;
    deleteItem(rid: string, id: string): Promise<void>;
}
