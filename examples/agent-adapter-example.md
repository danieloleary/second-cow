# Ask for one cow's status

From the repository root, read Lily Plum's record (cow 1003) for
the morning of 2026-12-28. Use her birth date with her barn number.

```python
import json
from pathlib import Path
from tools import agent_adapter

herd = Path("examples/simulated-farm")
status = agent_adapter.cow_status(
    herd / "cows.csv", herd / "events.csv", herd / "items.csv",
    "1003", "2018-12-01", "2026-12-28")
print(json.dumps(status, indent=2))
```

```json
{
  "state": "checked_open",
  "days_since_calving": 306,
  "services_since_calving": 5,
  "repeat_breeder": true,
  "last_service": "2026-10-25",
  "last_check": "2026-11-24",
  "hoof_flag": false
}
```
