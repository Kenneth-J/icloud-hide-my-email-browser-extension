import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PopupState,
  STATE_MACHINE_TRANSITIONS,
} from '../src/pages/Popup/stateMachine';

test('STATE_MACHINE_TRANSITIONS handles all valid state transitions', () => {
  assert.equal(
    STATE_MACHINE_TRANSITIONS[PopupState.SignedOut].AUTHENTICATE,
    PopupState.Authenticated
  );

  assert.equal(
    STATE_MACHINE_TRANSITIONS[PopupState.Authenticated].MANAGE,
    PopupState.AuthenticatedAndManaging
  );
  assert.equal(
    STATE_MACHINE_TRANSITIONS[PopupState.Authenticated].SIGN_OUT,
    PopupState.SignedOut
  );

  assert.equal(
    STATE_MACHINE_TRANSITIONS[PopupState.AuthenticatedAndManaging].GENERATE,
    PopupState.Authenticated
  );
  assert.equal(
    STATE_MACHINE_TRANSITIONS[PopupState.AuthenticatedAndManaging].SIGN_OUT,
    PopupState.SignedOut
  );
});
