// Sends every version of the address (http, www) to https://sidathheenatigala.com
const HOST = "sidathheenatigala.com";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ours = url.hostname === HOST || url.hostname === "www." + HOST;
    if (ours && (url.protocol !== "https:" || url.hostname !== HOST)) {
      url.protocol = "https:";
      url.hostname = HOST;
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
