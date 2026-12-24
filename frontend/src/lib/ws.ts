export interface CollabEvent {
  event: string;
  data?: Record<string, unknown>;
  timestamp?: string;
}

type Listener = (evt: CollabEvent) => void;

const isLocalHost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const WS_URL: string | null =
  import.meta.env.VITE_WS_URL || (isLocalHost ? 'ws://localhost:8000/ws' : null);

class CollabSocketClient {
  private ws: WebSocket | null = null;
  private listeners: Set<Listener> = new Set();
  private statusListeners: Set<(connected: boolean) => void> = new Set();
  private reconnectTimer: number | null = null;
  private pingTimer: number | null = null;
  public connected = false;

  connect() {
    if (!WS_URL) {
      this.setConnected(false);
      return;
    }
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }
    try {
      this.ws = new WebSocket(WS_URL);
      this.ws.onopen = () => {
        this.setConnected(true);
        this.pingTimer = window.setInterval(() => {
          if (this.ws?.readyState === WebSocket.OPEN) {
            this.ws.send('ping');
          }
        }, 25000);
      };
      this.ws.onmessage = (msg) => {
        try {
          const parsed = JSON.parse(msg.data) as CollabEvent;
          if (parsed.event === 'pong') return;
          this.listeners.forEach((fn) => fn(parsed));
        } catch {
          // ignore non-json message
        }
      };
      this.ws.onclose = () => {
        this.cleanup();
        this.setConnected(false);
        this.reconnectTimer = window.setTimeout(() => this.connect(), 4000);
      };
      this.ws.onerror = () => {
        this.ws?.close();
      };
    } catch {
      this.setConnected(false);
    }
  }

  private cleanup() {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private setConnected(val: boolean) {
    this.connected = val;
    this.statusListeners.forEach((fn) => fn(val));
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  subscribeStatus(fn: (connected: boolean) => void): () => void {
    this.statusListeners.add(fn);
    fn(this.connected);
    return () => this.statusListeners.delete(fn);
  }
}

export const collabSocket = new CollabSocketClient();
