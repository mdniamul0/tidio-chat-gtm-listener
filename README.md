# Tidio Chat GTM Event Listener

**Free Google Tag Manager listener for Tidio chat tracking. It fires tidio_chat when a visitor starts a conversation, fills the pre-chat survey or gets a bot or agent reply, so you can track chat leads in GA4, Google Ads and Meta.**

![Tidio Chat GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/tidio-chat-gtm-listener/

---

## What it does

The Tidio widget comes with Tidio's JavaScript API (`window.tidioChatApi`). This listener binds to its events (`conversationStart`, `preFormFilled`, `open`, `messageFromVisitor`, `messageFromOperator`) once Tidio is ready and pushes:

```js
{
  event: 'tidio_chat',
  chat_action: 'chat_started',
  is_first_message: false,
  page_path: '/pricing/'
}
```

Built-in safety:

- chat_started and prechat_submitted count once per session, chat_opened once per page
- Works whether GTM loads before or after Tidio (tidioChat-ready plus a backup check)
- One copy only when the tag fires twice
- Never sends name, email or message text

## Install in 6 steps

1. Keep the Tidio widget code on your site.
2. **GTM → Tags → New → Custom HTML.** Paste [`tidio-chat-gtm-listener.html`](tidio-chat-gtm-listener.html), trigger **All Pages**.
3. **Triggers → New → Custom Event**, event name `tidio_chat`, condition `chat_action` equals `chat_started`.
4. **Variables → New → Data Layer Variable**: `chat_action`, `is_first_message`, `from_bot`.
5. Fire your **GA4 event**, **Google Ads conversion** or **Meta Pixel** `Contact` on that trigger.
6. **Preview**, start a test chat, check `chat_started` fires once, then **Publish**.

## Files

| File | What it is |
|---|---|
| `tidio-chat-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `tidio-chat-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/tidio-chat-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/tidio-chat-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** adds message counts, bot or human reply flag, reply time, chat rating, SHA-256 hashed email, phone and name from the pre-chat survey, UTM values, every ad click ID, first-party cookies, IP location and a unique `event_id`, ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another tool tracked? Try the free [form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** the Tidio widget is not on this page. Check `window.tidioChatApi` in the console.
- **Two conversions per chat:** an old Tidio tag or Tidio's own Google Analytics integration is still sending events.
- **See what Tidio sends:** `['conversationStart','preFormFilled','messageFromOperator'].forEach(n => tidioChatApi.on(n, d => console.log(n, d)));`

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Tidio is a trademark of its owner. This project is not made by Tidio.
