describe('Kalvium Survey Form', function () {
  it('should have a form element', function () {
    const form = document.querySelector('form');
    expect(form).not.toBeNull();
  });

  it('should have input fields for name and email with placeholders and required attributes', function () {
    const nameInput = document.querySelector("input[name='name']");
    const emailInput = document.querySelector("input[name='email']");

    expect(nameInput).not.toBeNull();
    expect(emailInput).not.toBeNull();
    expect(nameInput.getAttribute('placeholder')).not.toBeNull();
    expect(emailInput.getAttribute('placeholder')).not.toBeNull();
    expect(nameInput.hasAttribute('required')).toBe(true);
    expect(emailInput.hasAttribute('required')).toBe(true);
  });

  it('should include at least one set of radio buttons with visible labels', function () {
    const radioInputs = document.querySelectorAll("input[type='radio']");
    expect(radioInputs.length).toBeGreaterThan(0);

    radioInputs.forEach((radio) => {
      const label = radio.closest('label');
      expect(label).not.toBeNull();
      expect(label.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  it('should include at least one set of checkboxes with visible labels', function () {
    const checkboxes = document.querySelectorAll("input[type='checkbox']");
    expect(checkboxes.length).toBeGreaterThan(0);

    checkboxes.forEach((checkbox) => {
      const label = checkbox.closest('label');
      expect(label).not.toBeNull();
      expect(label.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  it('should have a select dropdown with at least 2 options', function () {
    const select = document.querySelector('select');
    const options = select ? select.querySelectorAll('option') : [];
    expect(select).not.toBeNull();
    expect(options.length).toBeGreaterThan(1);
  });

  it('should have a submit button', function () {
    const submit = document.querySelector(
      "input[type='submit'], button[type='submit']"
    );
    expect(submit).not.toBeNull();
  });

  it('should include a title or heading for the form', function () {
    const heading = document.querySelector('h1, h2');
    expect(heading).not.toBeNull();
    expect(heading.textContent.toLowerCase()).toContain('survey');
  });
});
