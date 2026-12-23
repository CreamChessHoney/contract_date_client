import type { TicketData } from "@/components/home/ticket";
import type { TicketEntry } from "@/components/home/ticketbox";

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

export async function loadTickets(): Promise<TicketEntry[]> {
    const rows: (TicketData & { id: number })[] = await runRequest("readonly", store => store.getAll());
    return rows.reverse().map(row => ({ ...row, id: `added-${row.id}` }));
}

export async function saveTicket(ticket: TicketData, photo: File | null): Promise<TicketEntry> {
    const entry = { ...ticket, photo };
    const id = await runRequest("readwrite", store => store.add(entry));
    return { ...entry, id: `added-${id}` };
}
