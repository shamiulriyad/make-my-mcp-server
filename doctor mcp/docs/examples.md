# Example Requests and Responses

## 1) List tools

### cURL

```bash
curl http://localhost:3000/tools/list
```

### Response

```json
{
  "tools": [
    {
      "name": "get_doctor_schedule",
      "description": "Get the full availability schedule for a doctor.",
      "inputSchema": {
        "type": "object",
        "properties": {
          "doctor_id": {
            "type": "integer",
            "minimum": 1
          }
        },
        "required": ["doctor_id"],
        "additionalProperties": false
      }
    },
    {
      "name": "get_available_slots",
      "description": "Get available consultation slots for a doctor on a day of week."
    },
    {
      "name": "check_slot_availability",
      "description": "Check whether a doctor is available at a specific time on a day of week."
    },
    {
      "name": "get_today_schedule",
      "description": "Get the current weekday schedule for a doctor."
    },
    {
      "name": "get_week_schedule",
      "description": "Get the weekly schedule for a doctor."
    }
  ]
}
```

## 2) Call get_doctor_schedule

### cURL

```bash
curl -X POST http://localhost:3000/tools/call \
  -H "Content-Type: application/json" \
  -d '{
    "name": "get_doctor_schedule",
    "arguments": {
      "doctor_id": 12
    }
  }'
```

### Response

```json
{
  "success": true,
  "tool": "get_doctor_schedule",
  "content": {
    "doctor_id": 12,
    "total_records": 1,
    "schedule": [
      {
        "id": 1,
        "doctor_id": 12,
        "day_of_week": 1,
        "start_time": "09:00:00",
        "end_time": "13:00:00",
        "slot_duration_minutes": 30,
        "max_consultations": 4,
        "booked_count": 0,
        "available_consultations": 4,
        "is_available": true
      }
    ]
  }
}
```

## 4) Call check_slot_availability

### cURL

```bash
curl -X POST http://localhost:3000/tools/call \
  -H "Content-Type: application/json" \
  -d '{
    "name": "check_slot_availability",
    "arguments": {
      "doctor_id": 12,
      "day_of_week": 1,
      "time": "09:00"
    }
  }'
```

### Response

```json
{
  "success": true,
  "tool": "check_slot_availability",
  "content": {
    "doctor_id": 12,
    "day_of_week": 1,
    "time": "09:00:00",
    "is_available": true,
    "slot": {
      "time": "09:00:00",
      "start_time": "09:00:00",
      "end_time": "09:30:00",
      "slot_duration_minutes": 30,
      "max_consultations": 4,
      "booked_count": 1,
      "available_consultations": 3,
      "is_available": true
    }
  }
}
```

## 5) Call get_today_schedule

### cURL

```bash
curl -X POST http://localhost:3000/tools/call \
  -H "Content-Type: application/json" \
  -d '{
    "name": "get_today_schedule",
    "arguments": {
      "doctor_id": 12
    }
  }'
```

### Response

```json
{
  "success": true,
  "tool": "get_today_schedule",
  "content": {
    "doctor_id": 12,
    "date": "2026-06-11",
    "day_of_week": 4,
    "schedule": [],
    "available_slots": []
  }
}
```

## 6) Call get_week_schedule

### cURL

```bash
curl -X POST http://localhost:3000/tools/call \
  -H "Content-Type: application/json" \
  -d '{
    "name": "get_week_schedule",
    "arguments": {
      "doctor_id": 12
    }
  }'
```

### Response

```json
{
  "success": true,
  "tool": "get_week_schedule",
  "content": {
    "doctor_id": 12,
    "week_start": "2026-06-07",
    "schedule": [
      {
        "date": "2026-06-07",
        "day_of_week": 0,
        "schedule": [],
        "available_slots": []
      }
    ]
  }
}
```

## 3) Call get_available_slots

### cURL

```bash
curl -X POST http://localhost:3000/tools/call \
  -H "Content-Type: application/json" \
  -d '{
    "name": "get_available_slots",
    "arguments": {
      "doctor_id": 12,
      "day_of_week": "monday"
    }
  }'
```

### Response

```json
{
  "success": true,
  "tool": "get_available_slots",
  "content": {
    "doctor_id": 12,
    "day_of_week": 1,
    "total_slots": 6,
    "available_slots": [
      {
        "time": "09:00:00",
        "start_time": "09:00:00",
        "end_time": "09:30:00",
        "slot_duration_minutes": 30,
        "max_consultations": 4,
        "booked_count": 1,
        "available_consultations": 3,
        "is_available": true
      }
    ]
  }
}
```
