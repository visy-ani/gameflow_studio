# Test Branch Guide for CodeRabbit Testing

This guide provides instructions for creating test branches and PRs to test CodeRabbit features.

## Prerequisites

1. Ensure CodeRabbit is connected to your GitHub repository
2. Verify `.coderabbit.yaml` is in the repository root
3. Have a clean main/master branch

---

## Test Branch 1: Fix Existing Code Issues

**Branch Name**: `test-coderabbit-fixes`

### Steps:

```bash
git checkout -b test-coderabbit-fixes
```

### Changes to Make:

#### 1. Fix `src/components/Navbar/Navbar.tsx`

**Line 34**: Add missing dependency to useEffect

**Before**:
```typescript
}, [currentScrollY]);
```

**After**:
```typescript
}, [currentScrollY, lastScrollY]);
```

#### 2. Fix `src/components/layoutComponent/Landing/HeroSection.tsx`

**Line 32**: Fix video loading logic

**Before**:
```typescript
if(loadedVideos === totalVideos - 1){
  setLoading(false);
}
```

**After**:
```typescript
if(loadedVideos === totalVideos){
  setLoading(false);
}
```

#### 3. Fix `src/hooks/useMiniVideoClick.ts`

**Option A**: Implement the hook
```typescript
import { useState, useCallback } from 'react';

export const useMiniVideoClick = () => {
  const [hasClicked, setHasClicked] = useState(false);

  const handleClick = useCallback(() => {
    setHasClicked(true);
  }, []);

  return { hasClicked, handleClick };
};
```

**Option B**: Delete the file if unused

### Commit and Push:

```bash
git add .
git commit -m "Test: Fix existing code issues for CodeRabbit review"
git push origin test-coderabbit-fixes
```

### Create PR and Document:
- Create PR on GitHub
- Wait for CodeRabbit review
- Document feedback in `CODERABBIT_TESTING.md`

---

## Test Branch 2: Code Quality and Best Practices

**Branch Name**: `test-coderabbit-quality`

### Steps:

```bash
git checkout -b test-coderabbit-quality
```

### Changes to Make:

Add the test file `src/test-components/QualityTest.tsx` (already created in main)

### Commit and Push:

```bash
git add src/test-components/QualityTest.tsx
git commit -m "Test: Add quality test component for CodeRabbit review"
git push origin test-coderabbit-quality
```

### Create PR and Document:
- Create PR on GitHub
- Wait for CodeRabbit review
- Document feedback in `CODERABBIT_TESTING.md`

---

## Test Branch 3: Security Vulnerabilities

**Branch Name**: `test-coderabbit-security`

### Steps:

```bash
git checkout -b test-coderabbit-security
```

### Changes to Make:

Add the test file `src/test-components/SecurityTest.tsx` (already created in main)

### Commit and Push:

```bash
git add src/test-components/SecurityTest.tsx
git commit -m "Test: Add security test component for CodeRabbit review"
git push origin test-coderabbit-security
```

### Create PR and Document:
- Create PR on GitHub
- Wait for CodeRabbit review
- Document feedback in `CODERABBIT_TESTING.md`

---

## Test Branch 4: Performance Issues

**Branch Name**: `test-coderabbit-performance`

### Steps:

```bash
git checkout -b test-coderabbit-performance
```

### Changes to Make:

Modify `src/components/layoutComponent/Landing/Features.tsx` to add performance issues:

1. Remove memoization (if any)
2. Add inline functions in JSX
3. Add expensive calculations without useMemo
4. Remove React.memo if present

**Example changes**:
- Add inline arrow functions in map callbacks
- Calculate expensive values on every render
- Remove any existing optimization

### Commit and Push:

```bash
git add src/components/layoutComponent/Landing/Features.tsx
git commit -m "Test: Add performance issues for CodeRabbit review"
git push origin test-coderabbit-performance
```

### Create PR and Document:
- Create PR on GitHub
- Wait for CodeRabbit review
- Document feedback in `CODERABBIT_TESTING.md`

---

## Test Branch 5: Documentation Generation

**Branch Name**: `test-coderabbit-docs`

### Steps:

```bash
git checkout -b test-coderabbit-docs
```

### Changes to Make:

Add the test file `src/utils/helpers.ts` (already created in main)

### Commit and Push:

```bash
git add src/utils/helpers.ts
git commit -m "Test: Add helper functions for CodeRabbit documentation generation"
git push origin test-coderabbit-docs
```

### Create PR and Interact:
- Create PR on GitHub
- In PR comments, ask CodeRabbit: "Can you generate documentation for the functions in helpers.ts?"
- Document feedback in `CODERABBIT_TESTING.md`

---

## Test Branch 6: Unit Test Generation

**Branch Name**: `test-coderabbit-tests`

### Steps:

```bash
git checkout -b test-coderabbit-tests
```

### Changes to Make:

Add the test file `src/utils/calculations.ts` (already created in main)

### Commit and Push:

```bash
git add src/utils/calculations.ts
git commit -m "Test: Add calculation functions for CodeRabbit test generation"
git push origin test-coderabbit-tests
```

### Create PR and Interact:
- Create PR on GitHub
- In PR comments, ask CodeRabbit: "Can you generate unit tests for the functions in calculations.ts?"
- Document feedback in `CODERABBIT_TESTING.md`

---

## Test Branch 7: Large Refactoring

**Branch Name**: `test-coderabbit-refactor`

### Steps:

```bash
git checkout -b test-coderabbit-refactor
```

### Changes to Make:

Refactor `src/components/Navbar/Navbar.tsx`:

1. Extract `useScrollVisibility` hook:
   - Create `src/hooks/useScrollVisibility.ts`
   - Move scroll visibility logic to the hook

2. Extract `useAudioControl` hook:
   - Create `src/hooks/useAudioControl.ts`
   - Move audio control logic to the hook

3. Simplify Navbar component:
   - Use the extracted hooks
   - Clean up component structure

### Example Hook Files:

**src/hooks/useScrollVisibility.ts**:
```typescript
import { useEffect, useRef, useState } from "react";
import { useWindowScroll } from "react-use";
import gsap from "gsap";

export const useScrollVisibility = () => {
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const { y: currentScrollY } = useWindowScroll();

  useEffect(() => {
    if (!navContainerRef.current) return;

    if (currentScrollY === 0) {
      setIsNavVisible(true);
      setIsScrolled(false);
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false);
      setIsScrolled(true);
    } else {
      setIsNavVisible(true);
      setIsScrolled(true);
    }

    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    if (navContainerRef.current) {
      gsap.to(navContainerRef.current, {
        y: isNavVisible ? 0 : -100,
        opacity: isNavVisible ? 1 : 0,
        duration: 0.5,
        ease: "power3.out",
      });
    }
  }, [isNavVisible]);

  return { navContainerRef, isScrolled };
};
```

**src/hooks/useAudioControl.ts**:
```typescript
import { useEffect, useRef, useState } from "react";

export const useAudioControl = () => {
  const [isAudioPlaying, setAudioPlaying] = useState(false);
  const [isIndicatorActive, setIndicatorActive] = useState(false);
  const audioElementRef = useRef<HTMLAudioElement>(null);

  const toggleAudioIndicator = () => {
    setAudioPlaying((prevState) => !prevState);
    setIndicatorActive((prevState) => !prevState);
  };

  useEffect(() => {
    if (isAudioPlaying) {
      audioElementRef.current?.play();
    } else {
      audioElementRef.current?.pause();
    }
  }, [isAudioPlaying]);

  return {
    isAudioPlaying,
    isIndicatorActive,
    audioElementRef,
    toggleAudioIndicator,
  };
};
```

### Commit and Push:

```bash
git add .
git commit -m "Test: Refactor Navbar component for CodeRabbit review"
git push origin test-coderabbit-refactor
```

### Create PR and Document:
- Create PR on GitHub
- Wait for CodeRabbit review
- Document feedback in `CODERABBIT_TESTING.md`

---

## Test Branch 8: Pro - Agentic Chat

**Branch Name**: `test-coderabbit-pro-chat`

### Steps:

```bash
git checkout -b test-coderabbit-pro-chat
```

### Changes to Make:

Use existing test files or create a PR with complex GSAP animations from `HeroSection.tsx` or `Features.tsx`

### Commit and Push:

```bash
git add .
git commit -m "Test: Add complex code for CodeRabbit Agentic Chat testing"
git push origin test-coderabbit-pro-chat
```

### Create PR and Test Agentic Chat:

- Create PR on GitHub
- Wait for initial CodeRabbit review
- In PR comments, use `@coderabbitai` to ask questions:
  - "Can you explain how this GSAP animation works?"
  - "What are the performance implications of this code?"
  - "How can I optimize this component?"
  - "Generate a better implementation for this function"
- Document response quality and usefulness in `CODERABBIT_TESTING.md`

---

## Test Branch 9: Pro - Linters and SAST Tools

**Branch Name**: `test-coderabbit-pro-linters`

### Prerequisites:

1. Enable linters in CodeRabbit dashboard settings
2. Configure ESLint integration
3. Enable SAST (Static Application Security Testing) tools

### Steps:

```bash
git checkout -b test-coderabbit-pro-linters
```

### Changes to Make:

Add the test files `src/test-components/SecurityTest.tsx` and `src/test-components/QualityTest.tsx` (already created in main)

### Commit and Push:

```bash
git add src/test-components/SecurityTest.tsx src/test-components/QualityTest.tsx
git commit -m "Test: Add security and quality test files for linter/SAST testing"
git push origin test-coderabbit-pro-linters
```

### Create PR and Observe:

- Create PR on GitHub
- Observe how CodeRabbit synthesizes linter results
- Check if it provides actionable fixes
- Test security scanning capabilities
- Document findings in `CODERABBIT_TESTING.md`

---

## Test Branch 10: Pro - Enhanced Docstring Generation

**Branch Name**: `test-coderabbit-pro-docs`

### Steps:

```bash
git checkout -b test-coderabbit-pro-docs
```

### Changes to Make:

Add the test file `src/utils/helpers.ts` (already created in main)

### Commit and Push:

```bash
git add src/utils/helpers.ts
git commit -m "Test: Add helper functions for Pro docstring generation"
git push origin test-coderabbit-pro-docs
```

### Create PR and Interact:

- Create PR on GitHub
- In PR comment, use: `@coderabbitai generate docstrings`
- Request documentation for specific functions
- Test complex function documentation
- Compare quality with free version (if possible)
- Document findings in `CODERABBIT_TESTING.md`

---

## Test Branch 11: Pro - Enhanced Unit Test Generation

**Branch Name**: `test-coderabbit-pro-tests`

### Steps:

```bash
git checkout -b test-coderabbit-pro-tests
```

### Changes to Make:

Add the test file `src/utils/calculations.ts` (already created in main)

### Commit and Push:

```bash
git add src/utils/calculations.ts
git commit -m "Test: Add calculation functions for Pro unit test generation"
git push origin test-coderabbit-pro-tests
```

### Create PR and Interact:

- Create PR on GitHub
- In PR comment, use: `@coderabbitai generate unit tests`
- Request tests for specific functions
- Test different test frameworks (Jest, Vitest)
- Evaluate test quality and coverage
- Check edge case handling
- Document findings in `CODERABBIT_TESTING.md`

---

## Test Branch 12: Pro - Code Graph and Web Query

**Branch Name**: `test-coderabbit-pro-graph`

### Steps:

```bash
git checkout -b test-coderabbit-pro-graph
```

### Changes to Make:

Create a PR that uses external libraries (GSAP, React). You can use existing components like `HeroSection.tsx` or `Features.tsx` which already use GSAP and React.

### Commit and Push:

```bash
git add .
git commit -m "Test: Test CodeRabbit code graph and web query features"
git push origin test-coderabbit-pro-graph
```

### Create PR and Observe:

- Create PR on GitHub
- Observe if CodeRabbit queries web for library info (GSAP, React versions)
- Check if it maps dependencies
- Test if it analyzes downstream effects
- Document code graph visualization
- Document findings in `CODERABBIT_TESTING.md`

---

## Pro Features - Manual Testing (No Branch Required)

### Analytics Dashboards

**Location**: CodeRabbit Dashboard

**Steps**:
1. Navigate to CodeRabbit dashboard
2. Access "Analytics" or "Insights" section
3. Review available dashboards and metrics
4. Test date range filters
5. Check export capabilities
6. Document available insights in `CODERABBIT_TESTING.md`

### Customizable Reports

**Location**: CodeRabbit Dashboard

**Steps**:
1. Navigate to Reports section in dashboard
2. Create a custom report
3. Configure parameters (date ranges, metrics, filters)
4. Generate and export report
5. Test delivery integrations (if available)
6. Document report quality in `CODERABBIT_TESTING.md`

### Jira/Linear Integration (Optional)

**Location**: CodeRabbit Settings

**Steps**:
1. Navigate to CodeRabbit settings
2. Find integration section for Jira/Linear
3. Connect account (if you have Jira/Linear)
4. Create a test PR
5. Test issue creation from review comments
6. Test linking PR to existing issue
7. Document integration capabilities in `CODERABBIT_TESTING.md`

---

## Testing Checklist

For each test branch:

- [ ] Branch created from main/master
- [ ] Changes made as specified
- [ ] Committed and pushed
- [ ] PR created on GitHub
- [ ] CodeRabbit review received
- [ ] Feedback documented in `CODERABBIT_TESTING.md`
- [ ] Interactive questions asked (for docs/tests PRs)
- [ ] Results summarized

For Pro features:

- [ ] Linters enabled in CodeRabbit dashboard
- [ ] SAST tools enabled
- [ ] Agentic Chat tested with `@coderabbitai`
- [ ] Analytics dashboards explored
- [ ] Custom reports generated
- [ ] Pro docstring generation tested
- [ ] Pro unit test generation tested
- [ ] Code graph features observed

---

## Notes

- Each test branch should be independent
- Don't merge test branches to main
- Keep branches for reference until testing is complete
- Delete branches after documenting results (optional)
- Pro features require active Pro trial or subscription
- Some Pro features (Analytics, Reports) are tested in dashboard, not via PRs

