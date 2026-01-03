// Only load visual edit scripts when inside an iframe
    if (window.self !== window.top) {
      // Load debug monitor script
      var debugMonitorScript = document.createElement('script');
      debugMonitorScript.src = 'https://assets.emergent.sh/scripts/debug-monitor.js';
      document.head.appendChild(debugMonitorScript);

      // Configure Tailwind
      window.tailwind = window.tailwind || {};
      tailwind.config = {
        corePlugins: { preflight: false },
      };

      // Load Tailwind CDN
      var tailwindScript = document.createElement('script');
      tailwindScript.src = 'https://cdn.tailwindcss.com';
      document.head.appendChild(tailwindScript);
    }

!(function (t, e) {
      var o, n, p, r;
      e.__SV ||
        ((window.posthog = e),
          (e._i = []),
          (e.init = function (i, s, a) {
            function g(t, e) {
              var o = e.split(".");
              2 == o.length && ((t = t[o[0]]), (e = o[1])),
                (t[e] = function () {
                  t.push(
                    [e].concat(
                      Array.prototype.slice.call(
                        arguments,
                        0,
                      ),
                    ),
                  );
                });
            }
            ((p = t.createElement("script")).type =
              "text/javascript"),
              (p.crossOrigin = "anonymous"),
              (p.async = !0),
              (p.src =
                s.api_host.replace(
                  ".i.posthog.com",
                  "-assets.i.posthog.com",
                ) + "/static/array.js"),
              (r =
                t.getElementsByTagName(
                  "script",
                )[0]).parentNode.insertBefore(p, r);
            var u = e;
            for (
              void 0 !== a ? (u = e[a] = []) : (a = "posthog"),
              u.people = u.people || [],
              u.toString = function (t) {
                var e = "posthog";
                return (
                  "posthog" !== a && (e += "." + a),
                  t || (e += " (stub)"),
                  e
                );
              },
              u.people.toString = function () {
                return u.toString(1) + ".people (stub)";
              },
              o =
              "init me ws ys ps bs capture je Di ks register register_once register_for_session unregister unregister_for_session Ps getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey canRenderSurveyAsync identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty Es $s createPersonProfile Is opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing Ss debug xs getPageViewId captureTraceFeedback captureTraceMetric".split(
                " ",
              ),
              n = 0;
              n < o.length;
              n++
            )
              g(u, o[n]);
            e._i.push([i, s, a]);
          }),
          (e.__SV = 1));
    })(document, window.posthog || []);
    posthog.init("phc_yJW1VjHGGwmCbbrtczfqqNxgBDbhlhOWcdzcIJEOTFE", {
      api_host: "https://us.i.posthog.com",
      person_profiles: "identified_only", // or 'always' to create profiles for anonymous users as well
    });

// Google Forms Integration
// To find your entry IDs:
// 1. Open your Google Form
// 2. Right-click on a field and select "Inspect" (or press F12)
// 3. Look for the input element and find the "name" attribute
// 4. It will be in the format: entry.123456789
// 5. Replace the entry IDs below with your actual entry IDs

(function() {
  const GOOGLE_FORM_ID = '1FAIpQLSfLBdmCoVPNLV0ICdzfbB0nq-fPtXtSje8oUxO1ZYdcBzPjSA';
  const GOOGLE_FORM_URL = `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/formResponse`;
  
  // TODO: Replace these with your actual Google Form entry IDs
  // To find entry IDs: Open your Google Form, inspect the fields, and look for name="entry.XXXXX"
  const ENTRY_IDS = {
    name: 'entry.1154955899',      // Replace with your Name field entry ID
    email: 'entry.1425411190',     // Replace with your Email field entry ID
    project_details: 'entry.1684449721'  // Replace with your Project Details field entry ID
  };

  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  if (!form) return;

  function showMessage(text, isError = false) {
    formMessage.textContent = text;
    formMessage.className = isError 
      ? 'mb-4 p-4 rounded-xl text-sm bg-red-500/10 border border-red-500/20 text-red-400' 
      : 'mb-4 p-4 rounded-xl text-sm bg-neon-primary/10 border border-neon-primary/20 text-neon-primary';
    formMessage.classList.remove('hidden');
    
    // Scroll to message
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hideMessage() {
    formMessage.classList.add('hidden');
  }

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    hideMessage();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const projectDetails = document.getElementById('project_details').value.trim();

    // Validate form
    if (!name || !email || !projectDetails) {
      showMessage('Please fill in all fields.', true);
      return;
    }

    // Check if entry IDs are configured
    if (ENTRY_IDS.name.includes('XXXXX') || ENTRY_IDS.email.includes('XXXXX') || ENTRY_IDS.project_details.includes('XXXXX')) {
      showMessage('Please configure the Google Form entry IDs in script.js. See comments for instructions.', true);
      return;
    }

    // Disable submit button
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.innerHTML = '<span>Sending...</span>';

    try {
      // Create form data for Google Forms
      const formData = new FormData();
      formData.append(ENTRY_IDS.name, name);
      formData.append(ENTRY_IDS.email, email);
      formData.append(ENTRY_IDS.project_details, projectDetails);

      // Submit to Google Forms using fetch with no-cors mode
      // Note: We can't read the response due to CORS, but the form will still submit
      const response = await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
      });

      // Since we're using no-cors, we can't check the response
      // But if we get here without an error, assume success
      showMessage('Thank you! Your message has been sent successfully.');
      form.reset();
      
      // Track form submission in PostHog if available
      if (window.posthog) {
        posthog.capture('contact_form_submitted', {
          form_id: GOOGLE_FORM_ID
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showMessage('There was an error sending your message. Please try again or contact us directly.', true);
    } finally {
      // Re-enable submit button
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonText;
    }
  });
})();