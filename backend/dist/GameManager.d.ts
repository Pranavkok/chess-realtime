import { WebSocket } from "ws";
export declare class GameManager {
    private games;
    private pendingUsers;
    private users;
    constructor();
    addUser(socket: import("ws").WebSocket): void;
    removeUser(socket: WebSocket): void;
    private handleMessages;
}
//# sourceMappingURL=GameManager.d.ts.map