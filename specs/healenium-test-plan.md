# Healenium Test Environment Test Plan

## Application Overview

The Healenium test environment is designed to demonstrate self-healing test capabilities. It contains multiple interactive elements including text fields, checkboxes, links, and buttons that dynamically change their locators when triggered. This test plan covers functional testing of all elements, validation of state changes, and verification of self-healing behavior.

## Test Scenarios

### 1. Page Load and Title Verification

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify page loads with correct title

**File:** `tests/page-load.spec.ts`

**Steps:**
  1. Navigate to https://elenastepuro.github.io/test_env/index.html
  2. Wait for page to load completely
  3. Verify page title contains 'Healenium Test'
  4. Verify main heading 'Healenium Test Fields' is visible
  5. Verify description text 'All fields locators will be changed after click on button' is displayed

**Expected Results:**
  - Page title should contain 'Healenium Test'
  - Main heading should be visible
  - Description text should be visible on the page

### 2. Form Fields - Locator Changes

**Seed:** `tests/seed.spec.ts`

#### 2.1. Verify textbox 'Change: Id and TagName' changes after click

**File:** `tests/form-fields-id-tagname.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate textbox with label 'Change: Id and TagName'
  4. Verify textbox is visible and enabled
  5. Click 'Change locators' button
  6. Wait for DOM updates (500ms)
  7. Verify the textbox still exists and is visible

**Expected Results:**
  - Textbox should be visible initially
  - Textbox should remain visible after clicking 'Change locators'
  - Element should be found despite locator changes

#### 2.2. Verify textbox 'Change: ClassName' changes after click

**File:** `tests/form-fields-classname.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate textbox with label 'Change: ClassName'
  4. Verify textbox is visible
  5. Click 'Change locators' button
  6. Wait for DOM updates (500ms)
  7. Verify the textbox still exists and is visible

**Expected Results:**
  - Textbox should be visible before clicking button
  - Textbox should be visible after clicking button despite class name change
  - Element should be discoverable through accessible name

#### 2.3. Verify textbox 'Change: TagName' changes after click

**File:** `tests/form-fields-tagname.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate textbox with label 'Change: TagName'
  4. Verify textbox is visible and interactive
  5. Click 'Change locators' button
  6. Wait for DOM updates (500ms)
  7. Verify element is still visible after tag name change

**Expected Results:**
  - Textbox should be visible initially
  - Element should remain visible after tag name change
  - Self-healing locator should find element regardless of tag change

#### 2.4. Verify textbox 'Change: Name' changes after click

**File:** `tests/form-fields-name.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate textbox with label 'Change: Name'
  4. Verify textbox is visible
  5. Click 'Change locators' button
  6. Wait for DOM updates (500ms)
  7. Verify textbox is still visible with updated name attribute

**Expected Results:**
  - Textbox should be found before name change
  - Textbox should be found after name change
  - Element should remain functional and visible

### 3. Disabled State Changes

**Seed:** `tests/seed.spec.ts`

#### 3.1. Verify element changes from enabled to disabled state

**File:** `tests/enabled-to-disabled.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate textbox with label 'Change: Enabled to disabled'
  4. Verify textbox is enabled initially
  5. Verify textbox is visible
  6. Click 'Change locators' button
  7. Wait for DOM updates (500ms)
  8. Verify element is now disabled

**Expected Results:**
  - Textbox should be enabled initially
  - Textbox should be visible initially
  - Textbox should become disabled after clicking button
  - Element should still be locatable after state change

### 4. Checkbox State Changes

**Seed:** `tests/seed.spec.ts`

#### 4.1. Verify disabled checkbox changes after click

**File:** `tests/checkbox-disabled.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate the disabled checkbox in the form section
  4. Verify checkbox is disabled
  5. Click 'Change locators' button in form section
  6. Wait for DOM updates (500ms)
  7. Verify checkbox is still visible and disabled

**Expected Results:**
  - Checkbox should be disabled initially
  - Checkbox should remain visible after locator change
  - Checkbox state should be findable despite changes

#### 4.2. Verify checked checkbox in form changes after click

**File:** `tests/checkbox-checked-form.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate the checked checkbox in the form section
  4. Verify checkbox is checked and visible
  5. Click 'Change locators' button
  6. Wait for DOM updates (500ms)
  7. Verify checkbox is still visible

**Expected Results:**
  - Checkbox should be checked initially
  - Checkbox should be visible after locator change
  - Element should remain locatable despite changes

#### 4.3. Verify all checkboxes in second section are checked

**File:** `tests/checkbox-second-section.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate the 3 checkboxes in the second section
  4. Verify all 3 checkboxes are checked
  5. Verify all checkboxes are visible
  6. Click 'Change locators' button in section 2
  7. Wait for DOM updates (500ms)
  8. Verify all checkboxes remain visible

**Expected Results:**
  - All 3 checkboxes should be checked initially
  - All checkboxes should remain visible after locator change
  - Elements should be discoverable as a group after changes

### 5. Link Text and Navigation

**Seed:** `tests/seed.spec.ts`

#### 5.1. Verify link text 'Change: LinkText, PartialLinkText' and navigate

**File:** `tests/link-text-change.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate link with text 'Change: LinkText, PartialLinkText'
  4. Verify link is visible
  5. Verify link points to 'https://healenium.io/'
  6. Click 'Change locators' button
  7. Wait for DOM updates (500ms)
  8. Verify link is still visible with updated text

**Expected Results:**
  - Link should be visible with original text
  - Link should have correct href attribute
  - Link should remain visible and navigable after text change
  - Self-healing should find link despite text changes

### 6. Button Interactions

**Seed:** `tests/seed.spec.ts`

#### 6.1. Verify 'Generate alert' button shows alert

**File:** `tests/generate-alert-button.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate 'Generate alert' button
  4. Verify button is visible and enabled
  5. Click 'Generate alert' button
  6. Handle the alert dialog
  7. Verify alert was triggered

**Expected Results:**
  - Button should be visible
  - Clicking button should trigger an alert
  - Alert dialog should appear

#### 6.2. Verify 'Change locators' button triggers element changes

**File:** `tests/change-locators-button.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Get initial state of first textbox content
  4. Locate 'Change locators' button in form section
  5. Verify button is visible and enabled
  6. Click 'Change locators' button
  7. Wait for DOM updates (500ms)
  8. Verify elements have changed but are still accessible

**Expected Results:**
  - Button should be visible and clickable
  - Clicking should trigger DOM changes
  - All elements should remain functional after changes

#### 6.3. Verify 'Create wait locator' button in section 2

**File:** `tests/create-wait-locator-button.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Locate 'Create wait locator' button in second section
  4. Verify button is visible and enabled
  5. Click 'Create wait locator' button
  6. Wait for page updates
  7. Verify no errors occurred

**Expected Results:**
  - Button should be visible
  - Button should be clickable
  - Action should complete without errors

### 7. Edge Cases and Error Handling

**Seed:** `tests/seed.spec.ts`

#### 7.1. Verify all elements remain on page after rapid clicks

**File:** `tests/rapid-clicks.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Click 'Change locators' button in form section
  4. Wait 200ms
  5. Click 'Change locators' button again
  6. Wait 200ms
  7. Click 'Change locators' button a third time
  8. Wait for DOM updates
  9. Verify all expected elements are still visible

**Expected Results:**
  - All elements should remain visible after rapid changes
  - No JavaScript errors should occur
  - Page should remain stable and responsive

#### 7.2. Verify form input interactions after locator changes

**File:** `tests/input-after-changes.spec.ts`

**Steps:**
  1. Navigate to the test page
  2. Wait for page to load
  3. Type text into first textbox
  4. Click 'Change locators' button
  5. Wait for DOM updates
  6. Locate the textbox using flexible selector
  7. Type additional text into updated textbox
  8. Verify textbox contains entered text

**Expected Results:**
  - Should be able to input text before changes
  - Should be able to locate and input text after changes
  - Text should remain in the textbox
