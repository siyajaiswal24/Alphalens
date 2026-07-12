/**
 * Minimal Server-Sent-Events helper. Lets the LangGraph pipeline push real
 * per-node progress to the browser instead of the frontend faking a timer.
 */
function initSseStream(res) {
    res.writeHead(200, {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
    });
    res.flushHeaders?.();

    let closed = false;

    return {
        send(event, data) {
            if (closed) return;
            res.write(`event: ${event}\n`);
            res.write(`data: ${JSON.stringify(data)}\n\n`);
        },
        close() {
            if (closed) return;
            closed = true;
            res.end();
        },
    };
}

module.exports = { initSseStream };
