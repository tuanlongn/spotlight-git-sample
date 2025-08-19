# Git Training Exercise: Merge vs Rebase

## Mục tiêu bài tập

Bài tập này giúp học viên hiểu rõ sự khác biệt giữa **merge** và **rebase**, cũng như tầm quan trọng của việc **commit code theo scope cụ thể**.

## Tình huống hiện tại

### Repository State
- **Branch `main`**: Chứa setup cơ bản của TODO app
- **Branch `feature/A`**: Chứa 5 commits với các tính năng mới

### Commits trong feature/A
```
37f0c4a docs: enhance Git training exercise instructions
4fc26ea docs: add CHANGELOG.md with feature history  
ae820f7 test: add comprehensive unit tests for TodoManager
cca7273 feat(cli): add advanced CLI commands
0c6083b feat(todo-manager): add update and search functionality
```

## Bài tập 1: Phân tích Commit Structure

### Câu hỏi thảo luận:
1. Quan sát các commit message, chúng có điểm gì chung?
2. Mỗi commit có scope rõ ràng không? Tại sao?
3. Commit nào là "atomic" (chỉ làm một việc)?

### Thực hành:
```bash
# Xem chi tiết từng commit
git show 0c6083b  # feat commit
git show ae820f7  # test commit  
git show 4fc26ea  # docs commit

# So sánh toàn bộ thay đổi
git diff main..feature/A --stat
```

## Bài tập 2: Merge Strategy Practice

### Scenario A: Merge Commit (Preserve History)

```bash
# Bước 1: Checkout main branch
git checkout main

# Bước 2: Merge với merge commit
git merge feature/A

# Bước 3: Xem kết quả
git log --oneline --graph
```

**Kết quả mong đợi**: Tạo merge commit, giữ nguyên lịch sử branch

### Scenario B: Rebase (Linear History)

```bash
# Bước 1: Reset về trạng thái trước merge
git reset --hard HEAD~1

# Bước 2: Checkout feature branch
git checkout feature/A

# Bước 3: Rebase lên main
git rebase main

# Bước 4: Merge fast-forward
git checkout main
git merge feature/A

# Bước 5: Xem kết quả
git log --oneline --graph
```

**Kết quả mong đợi**: Lịch sử tuyến tính, không có merge commit

## Bài tập 3: Conflict Resolution

### Tạo conflict scenario:

```bash
# Reset về trạng thái ban đầu
git reset --hard 0caa60b
git branch -D feature/A
git checkout -b feature/A 0caa60b

# Tạo thay đổi trên main
git checkout main
echo '# TODO App v2.0' > README.md
git add README.md
git commit -m "docs: update README title"

# Tạo thay đổi conflict trên feature/A
git checkout feature/A  
echo '# Advanced TODO Application' > README.md
git add README.md
git commit -m "docs: enhance README title"

# Thử merge và giải quyết conflict
git checkout main
git merge feature/A
```

### Giải quyết conflict:
1. Mở file có conflict
2. Chọn version phù hợp hoặc kết hợp
3. Remove conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`)
4. Add và commit

## Bài tập 4: Interactive Rebase

```bash
# Squash commits liên quan
git rebase -i HEAD~3

# Trong editor, thay đổi 'pick' thành 'squash' cho commits muốn gộp
# Ví dụ:
# pick abc1234 feat: add feature
# squash def5678 fix: typo in feature
# squash ghi9012 docs: update feature docs
```

## Câu hỏi thảo luận

### 1. Khi nào nên dùng Merge?
- ✅ Feature branches lớn với nhiều commits
- ✅ Muốn giữ lại context của branch
- ✅ Collaborative development
- ✅ Release branches

### 2. Khi nào nên dùng Rebase?
- ✅ Sync feature branch với main
- ✅ Cleanup commit history trước merge
- ✅ Tạo linear history
- ❌ **KHÔNG** rebase shared branches

### 3. Best Practices cho Commit Messages
- **Format**: `type(scope): description`
- **Types**: feat, fix, docs, test, refactor, style
- **Scope**: component/module affected
- **Description**: What was changed

### 4. Atomic Commits
- Mỗi commit chỉ làm **một việc**
- Có thể revert độc lập
- Dễ review và debug
- Clear commit message

## Kết luận

### Key Takeaways:
1. **Merge preserves history** - tốt cho collaboration
2. **Rebase creates clean history** - tốt cho maintainability  
3. **Atomic commits** giúp code review và debugging
4. **Conventional commits** giúp automation và clarity
5. **Always update from main** trước khi merge

### Workflow khuyến nghị:
```bash
# 1. Tạo feature branch
git checkout -b feature/new-feature

# 2. Làm việc với atomic commits
git commit -m "feat(auth): add login validation"
git commit -m "test(auth): add login tests"
git commit -m "docs(auth): update API documentation"

# 3. Sync với main thường xuyên
git fetch origin
git rebase origin/main

# 4. Tạo PR/MR cho code review
# 5. Merge sau khi approved
```

## Bài tập nâng cao

1. **Git Hooks**: Setup pre-commit hook kiểm tra commit message format
2. **Git Bisect**: Tìm commit gây bug
3. **Cherry-pick**: Apply specific commits
4. **Reflog**: Recover "lost" commits