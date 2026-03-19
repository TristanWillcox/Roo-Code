# Roo Code UI/UX Simplification Plan

## Overview

This document outlines a phased approach to simplify the Roo Code chat UI, reducing user overwhelm while preserving all functionality.

**Current State**: ChatRow.tsx (1700 lines), ChatView.tsx (1780 lines), 20+ tool cases, numerous noisy internal messages.

**Goal**: Minimalist UI that shows users what matters, hides implementation details.

---

## Phase 1: Message Filtering (Low Risk)

**Goal**: Hide noisy internal messages from users without changing rendering logic.

### 1.1 Enhance `visibleMessages` Filter in ChatView.tsx

Currently filtered but could hide more:

- `api_req_started` → Hide (show single progress indicator instead)
- `api_req_finished` → Already hidden
- `api_req_retry_delayed` → Hide (shown via ErrorRow already)
- `api_req_rate_limit_wait` → Hide (shown via progress indicator)
- `api_req_retried` → Hide
- `api_req_deleted` → Hide
- `mcp_server_request_started` → Hide
- `mcp_server_response` → Hide
- `checkpoint_saved` → Hide by default (show minimal indicator optionally)
- `condense_context` → Hide by default
- `sliding_window_truncation` → Hide by default
- `user_feedback` with empty text → Hide

### 1.2 Consolidate API State into Single Progress Indicator

Replace multiple `api_req_*` messages with single "Working..." indicator in TaskHeader.

**Changes**: ChatView.tsx - enhance `isStreaming` logic

---

## Phase 2: Tool Consolidation (Medium Risk)

**Goal**: Reduce 20+ tool cases to ~8 consolidated categories.

### 2.1 Consolidate File Operation Tools

| Current Tools                                                                                                                                                       | Consolidated To  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `editedExistingFile`, `appliedDiff`, `newFileCreated`, `searchAndReplace`, `search_and_replace`, `search_replace`, `edit`, `edit_file`, `apply_patch`, `apply_diff` | `file_edit`      |
| `readFile` (single + batch)                                                                                                                                         | `file_read`      |
| `listFilesTopLevel`, `listFilesRecursive`                                                                                                                           | `directory_list` |
| `searchFiles`                                                                                                                                                       | `file_search`    |
| `codebaseSearch`                                                                                                                                                    | `code_search`    |
| `insertContent`                                                                                                                                                     | `file_insert`    |

### 2.2 Consolidate Other Tools

| Current Tools     | Consolidated To                         |
| ----------------- | --------------------------------------- |
| `skill`           | Keep separate (rare, distinct)          |
| `switchMode`      | Keep separate (user-initiated)          |
| `newTask`         | Keep separate (subtask creation)        |
| `finishTask`      | Keep separate (subtask completion)      |
| `runSlashCommand` | Keep separate                           |
| `generateImage`   | Keep separate                           |
| `use_mcp_server`  | Keep separate (MCP is distinct feature) |

### 2.3 Simplify Tool Display

**Before**:

```
[File icon] "wants to edit" → Expand → Show full diff
```

**After**:

```
[File icon] "Modified 3 files" → Expand → Show summary with line counts
```

Or for reads:

```
[Eye icon] "Reading 5 files..." → Collapse to just "Read 5 files" when complete
```

**Changes**: ChatRow.tsx - consolidate switch cases (lines 431-1006)

---

## Phase 3: UI Deduplication (Medium Risk)

**Goal**: Remove redundant displays.

### 3.1 Cost Display

**Before**: Cost shown in TaskHeader AND in each `api_req_started` message

**After**: Cost shown ONLY in TaskHeader (expandable for breakdown)

### 3.2 Expandable Sections

**Before**: Every message has expand toggle, even simple text

**After**:

- Text messages: Not expandable (or minimal expand for long content)
- Tool operations: Expandable by default for details
- Errors: Always visible, expandable for stack traces

### 3.3 Progress Indicators

**Before**: Multiple progress indicators (streaming, API calls, MCP, etc.)

**After**: Single progress indicator in header, context-specific in message area only when blocking

### 3.4 Remove Redundant Buttons

- Remove "open in editor" buttons from collapsed views
- Keep copy button only in expanded views
- Simplify mode selector UI

**Changes**: Multiple components - TaskHeader, ChatRow, CodeAccordion, ToolUseBlock

---

## Phase 4: Notification Reduction (Low Risk)

**Goal**: Reduce audio/visual interruptions.

### 4.1 Sound Consolidation

**Current**: notification.wav, celebration.wav, progress_loop.wav

**After**:

- Keep celebration for task completion
- Keep single notification sound for errors requiring attention
- Remove progress_loop (already subtle)

### 4.2 Banner/Toast Reduction

**Before**: Announcement, checkpointWarning, QueuedMessages, DismissibleUpsell, AutoApprovedRequestLimitWarning, TooManyToolsWarning

**After**: Stack notifications, auto-dismiss non-critical ones

**Changes**: ChatView.tsx, Announcement.tsx, CheckpointWarning.tsx

---

## Phase 5: Component Architecture (Higher Risk)

**Goal**: Simplify the component hierarchy.

### 5.1 Create Simplified ChatRow

Option A: Refactor existing ChatRow.tsx (1700 lines → ~500 lines)
Option B: Create new SimplifiedChatRow and feature-flag

### 5.2 Extract Message Renderers

```
/components/chat/messages/
  UserMessage.tsx      - User input display
  AiMessage.tsx        - AI text response
  ToolMessage.tsx      - Consolidated tool display
  ErrorMessage.tsx     - Error display
  ProgressMessage.tsx  - In-progress states
```

### 5.3 Simplify Provider Hierarchy

**Before**: ErrorBoundary → ExtensionState → Translation → Query → Tooltip → App

**After**: ExtensionState → (everything else via context or props)

---

## Implementation Order

```
Phase 1 (1-2 days)
├── Enhance visibleMessages filter
└── Add single progress indicator

Phase 2 (2-3 days)
├── Consolidate tool switch cases
└── Simplify tool display text

Phase 3 (1-2 days)
├── Dedupe cost displays
├── Simplify expandable sections
└── Reduce button redundancy

Phase 4 (1 day)
├── Consolidate sounds
└── Stack notifications

Phase 5 (3-5 days)
├── Extract message renderers
├── Create SimplifiedChatRow
└── Clean up provider hierarchy
```

---

## Files to Modify

### High Priority

- `webview-ui/src/components/chat/ChatView.tsx` - Message filtering, progress
- `webview-ui/src/components/chat/ChatRow.tsx` - Tool consolidation
- `webview-ui/src/components/chat/TaskHeader.tsx` - Cost display
- `webview-ui/src/components/chat/context-management/*.tsx` - Consolidate/remove

### Medium Priority

- `webview-ui/src/components/common/ErrorRow.tsx` - Simplify
- `webview-ui/src/components/common/WarningRow.tsx` - Simplify
- `webview-ui/src/components/common/CodeAccordion.tsx` - Simplify buttons
- `webview-ui/src/components/common/ToolUseBlock.tsx` - Simplify

### Lower Priority

- `webview-ui/src/components/chat/ReasoningBlock.tsx` - Maybe merge into text
- `webview-ui/src/components/chat/Markdown.tsx` - Simplify
- `webview-ui/src/components/chat/ProgressIndicator.tsx` - Unify

---

## Testing Strategy

1. **Unit Tests**: Message filtering logic
2. **Visual Regression**: Screenshot comparisons for common flows
3. **E2E Tests**: Critical paths (task creation, tool approval, completion)
4. **Manual Testing**: Each tool type renders correctly

---

## Success Metrics

- **Before**: 50+ message types visible in a typical task
- **After**: 10-15 message types visible in a typical task
- **Tool cases**: 20+ switch cases → 8-10 consolidated cases
- **Lines of ChatRow.tsx**: 1700 → ~800-1000
- **Lines of ChatView.tsx**: 1780 → ~1200-1400

---

## Rollback Plan

If any phase causes issues:

1. Feature flags for phased changes
2. Git tags for each phase completion
3. Can revert individual phases without full revert
