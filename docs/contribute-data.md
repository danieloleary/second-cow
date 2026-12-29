# Contribute Your Herd's Data

Hey. Thanks for even considering this.

If you share your herd's records with us, here is what we are hoping for, and exactly what happens next.

WHAT HELPS THE MOST

The three files your system already makes: the cow file, the event file, and the item list that travels with them. The fuller the history, the better, and no need to tidy anything up first.

It is a little like a story. The good parts only make sense with the whole thing. A cow who keeps coming back lame, a breeding nobody followed up on, a family line that quietly outperforms: those patterns live in complete records. Whatever you are comfortable sending is genuinely appreciated, and the whole record helps the most.

THE IDEA, PLAIN AND SIMPLE

Records that get shared get cleaned up, pooled together, and opened up for everyone. Other farmers, researchers, folks building tools. Your neighbors, your competitors, all of it. That openness is the point, and we would rather say it right here than bury it anywhere.

In return, everyone who contributes gets something no single farm can build alone: the world's herd to compare their own cows against. Your record makes the pool smarter. The pool makes your mornings smarter. It only works if people are generous, and farmers usually are.

WHAT WE TAKE OFF, AND WHAT STAYS

Before anything is pooled, the personal layer comes off. Your name, your farm's name, any contact details, and your cows' names. Where you farm is entirely your call: state, region, or say nothing at all.

What stays is the working record itself: barn numbers and birth dates, which is simply how a cow is known inside her own herd's paperwork, the true dates, because timing is where the patterns live, and the events and production numbers. There is a little tool that does the cleaning on your own computer, and it shows you a receipt of every change it made, before anything goes anywhere. Anything you would rather keep back, keep back. No hard feelings, ever.

WHEN YOU ARE READY

1. Run the checker, if you like. It is a nice way to see your own record clearly.
2. Run the cleaner and read the receipt.
3. Send the cleaned copy along.

And thank you. Whether you send everything or just look around first, this project exists because farmers know things the rest of us are still learning.

## The commands

From the `tools/` folder, with your three export files:

```
python3 export_check.py cows.csv events.csv items.csv
python3 sanitize_export.py cows.csv events.csv items.csv sanitized/
```

The cleaner writes the cleaned copies into the `sanitized/` folder and prints the receipt on screen.

Send the cleaned copy to: [Dan fills in the channel here]
