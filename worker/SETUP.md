# Photo drop setup (free plan, about 10 minutes)

This puts a tiny storage service online so a shared pin can carry its photo. Nothing here costs money on the free plan. If the free daily limit is ever used up, photo uploads simply stop for the rest of the day and the app shares the pin without the photo.

Cloudflare may move buttons around. If a label below does not match exactly, look for the closest one.

## 1. Make a free Cloudflare account
1. Go to cloudflare.com and choose Sign up.
2. Use your email and a new password. Verify the email.
3. You do not need a website or a domain. Skip any offer to add one. Do not enter a card.

## 2. Make the storage box (KV)
1. In the left menu open Storage and databases, then KV (it may be under Workers KV).
2. Choose Create a namespace.
3. Name it `mineseeker-photos` and save.

## 3. Make the Worker
1. In the left menu open Workers and Pages, then Create, then Create Worker.
2. Name it `mineseeker-photos` and choose Deploy (the sample code is fine for now).
3. Choose Edit code.
4. Delete everything in the editor, then paste in the whole contents of `photo-worker.js` from this folder.
5. Choose Deploy.

## 4. Connect the Worker to the storage box
1. Open the Worker, then Settings, then Bindings (it may say Variables and bindings).
2. Choose Add, then KV namespace.
3. Variable name: `PHOTOS` (capital letters, exactly this).
4. KV namespace: pick `mineseeker-photos`.
5. Save and deploy.

## 5. Find the address and test it
1. On the Worker's page, copy its address. It looks like `https://mineseeker-photos.YOURNAME.workers.dev`.
2. Open that address in your phone browser. You should see: `MineSeeker photo drop is running.`
3. Send that address to Claude. Claude puts it into the app and ships the next build.

## If you ever want to turn it off
Delete the Worker in the Cloudflare dashboard. The app notices the photos cannot be stored and shares the pin as text, then the photo as a separate message, like before.

## What it keeps
Only the shared photo (a small JPEG) for 30 days, under a random 16 character code. Nothing about the person, no account, no location. The pin's coordinates travel in the link, not in storage.
