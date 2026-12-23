import type { TicketEntry, TicketRepository } from "@/domain/tickets/ticket";

const storeName = "tickets";

async function runRequest<T>(
    mode: IDBTransactionMode,
    request: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
    const database = await new Promise<IDBDatabase>((resolve, reject) => {
        const open = indexedDB.open("contract-date", 1);
        open.onupgradeneeded = () => {
            open.result.createObjectStore(storeName, { keyPath: "id", autoIncrement: true });
        };
        open.onsuccess = () => resolve(open.result);
        open.onerror = () => reject(open.error);
    });

    try {
        return await new Promise<T>((resolve, reject) => {
            const transaction = database.transaction(storeName, mode);
            const operation = request(transaction.objectStore(storeName));
            transaction.oncomplete = () => resolve(operation.result);
            transaction.onabort = () => reject(transaction.error);
        });
    } finally {
        database.close();
    }
}

type StoredTicket = Omit<TicketEntry, "id"> & { id: number };

export const indexedDbTickets: TicketRepository = {
    async loadTickets() {
        const rows: StoredTicket[] = await runRequest("readonly", store => store.getAll());
        return rows.reverse().map(row => ({ ...row, id: `added-${row.id}` }));
    },

    async saveTicket(ticket) {
        const id = await runRequest("readwrite", store => store.add(ticket));
        return { ...ticket, id: `added-${id}` };
    },
};
