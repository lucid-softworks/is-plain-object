# `@lucid-softworks/is-plain-object`

Check whether a value is an ordinary object literal or a null-prototype object.
Arrays, dates, maps, and class instances are rejected.

```ts
import { isPlainObject } from "@lucid-softworks/is-plain-object";

isPlainObject({ key: "value" }); // true
isPlainObject(new Date()); // false
```
