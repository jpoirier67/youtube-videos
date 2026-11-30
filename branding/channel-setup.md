# Channel setup: Second Person

Files in this folder:
- `profile-picture.png`: 800×800, Sprout on yellow (safe for YouTube's circle crop)
- `banner.png`: 2560×1440; name, Sprout and tagline all sit inside YouTube's mobile safe area
- Want a different channel name? Tell Claude: the banner text is code (`src/branding/Banner.tsx`), so it can be changed and re-rendered for free.

## Step by step (YouTube Studio → Customization)
1. **Basic info**
   - **Name:** Second Person
   - **Handle:** `@SecondPersonStories` (or `@SecondPersonYT` if taken). Check it's free first.
   - **Description:** paste the text below.
2. **Branding:** upload `profile-picture.png` (Picture) and `banner.png` (Banner image). Skip the video watermark for now.
3. **Layout:** set *Channel trailer* (for non-subscribers) to video 1 once it's published, and add a *For You* section.

## Channel description (paste as-is)
> What if it happened to YOU?
>
> Every week, a new story told directly to you: you get a strange power, the world changes, and you have to live with what happens next. Animated "what if" stories starring Sprout, the guy who always ends up in way over his head.
>
> 🌱 New story every week
> 💬 Comment your own "what if". The best ones become episodes (with credit!)

## Shorts from video 1
Upload each as a Short (vertical files in `out/`). In the Short's settings, use **Related video** to link the full video 1. That adds a tappable link under the Short.

| File | Title | Description |
|---|---|---|
| `Short-Hook.mp4` | What if you could stop time… but they can still SEE you? #shorts | Everyone you freeze is still awake. Full story on the channel. #whatif #stoptime #animation |
| `Short-Twist.mp4` | Your best friend saw EVERYTHING 😳 #shorts | You thought the chair prank was harmless… Full story on the channel. #whatif #storytime #animation |
| `Short-Rescue.mp4` | You froze time to save her… and they all saw #shorts | 8 seconds. That's all you need. Full story on the channel. #whatif #hero #animation |

**Posting plan:** publish video 1 first. Then post one Short per day for the next 3 days, around the same time of day as the video.
