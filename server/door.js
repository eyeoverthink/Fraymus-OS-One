// The studio can run code on this computer, so it answers only pages that this computer serves.
// Without this, any website open in the same browser could use it. Tools without a browser, like curl, send no Origin and keep working.
const HERE = /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/i;

export function fromHere(headers) {
  const { host, origin } = headers;
  if (!HERE.test(host || "")) return false;
  if (origin === undefined) return true;
  const said = /^https?:\/\/(.+)$/i.exec(origin);
  return Boolean(said && HERE.test(said[1]));
}

export function door(req, res, next) {
  if (fromHere(req.headers)) return next();
  return res.status(403).json({ error: "The studio only answers pages on this computer." });
}
