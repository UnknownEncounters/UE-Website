/*
  ============================================================
   UPDATES — this is the only file you need to edit to post.
  ============================================================

  To post a new update, copy one of the blocks below, paste it
  at the TOP of the list, and change the text. Newest goes first.

  Fields:
    title    (required)  Headline of the update
    date     (required)  "YYYY-MM-DD"
    tag      (optional)  Short label, e.g. "News", "Video", "Event", "Behind the Scenes"
    body     (required)  The text. Leave a blank line between paragraphs.
    image    (optional)  Path or URL to a picture, e.g. "assets/updates/my-photo.jpg"
    youtube  (optional)  A YouTube video ID or full link — it gets embedded
    link     (optional)  { label: "Watch now", url: "https://..." }
    pinned   (optional)  true = stays at the top and gets highlighted

  Watch the commas! Every block ends with  },  and every line
  inside a block ends with a comma (except the last one is fine either way).
*/

window.UE_UPDATES = [
  {
    title: "The new Unknown Encounters site is live",
    date: "2026-12-09",
    tag: "News",
    pinned: true,
    body: `Welcome to the new home of Unknown Encounters.

This is where we'll post updates, announcements, new episodes and everything else going on behind the scenes. Check back often — and follow us on YouTube, TikTok and Instagram so you never miss an encounter.`,
    link: { label: "Subscribe on YouTube", url: "https://www.youtube.com/@OfficialUnknownEncounters?sub_confirmation=1" },
  },

  {
    title: "Example: New video drop",
    date: "2026-12-01",
    tag: "Video",
    body: `This is an example post showing how a video update looks. Paste a YouTube link or ID into the "youtube" field and it embeds right here.

Delete this post once you've added your own.`,
    // youtube: "https://www.youtube.com/watch?v=VIDEO_ID_HERE",
    link: { label: "Go to our channel", url: "https://www.youtube.com/@OfficialUnknownEncounters" },
  },

  {
    title: "Example: Merch is coming",
    date: "2026-11-20",
    tag: "Behind the Scenes",
    body: `Another example post. Use updates like this to tease what's next — merch, investigations, collabs, livestreams, anything.

Delete this post once you've added your own.`,
  },
];
