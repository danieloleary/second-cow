# The Animal Key

How one cow is told from another inside a herd's record.

## The working key

Inside one herd, one record system, an animal is keyed by two
things together:

**Barn number + birth date.**

Neither half is enough alone. Barn numbers repeat: a farm reuses a
number when a cow leaves, so barn number 412 in 2019 and barn
number 412 in 2024 are usually two different cows. Birth dates
repeat too, across hundreds of calves. Together, the pair is the
key every part of the record joins on: her events, her test days,
her lab results, her genomic file.

## Why the birth date half is fenced

Half the key is a date the record must carry from a source. A
missing birth date on a real record is a gap, and it stays a gap,
named. It is never filled in by a model, a guess, or a plausible
estimate, because a wrong date does not just misdate one cow. It
attaches her whole history, and her lab values, to the wrong animal.
A lab value on the wrong cow is worse than no value.

## The key is not the identity

The working key is how a herd's own record stays joined. It is not
her identity in the world. Her identity is the stack of schemes in
[`identity-schemes.md`](identity-schemes.md): the official numbers
(AIN 840, RFID, herdbook, registration) that can resolve her across
systems, held as links with a basis and a confidence, never as
silent merges.

The two rules work together:

- Inside one herd's export, join on barn number + birth date.
- Across systems, resolve only through the identity schemes, and
  let a farm-local number propose a match, never make one.
