var port = null;
var requestId = 0;
var pendingRequests = {};
var pendingReqId_checkExt = 0;

function connect() {
  port = chrome.runtime.connectNative('compuoffice.native.chrome');

  port.onMessage.addListener(function (message) {
    if (message && message.id) {
      const id = message.id;

      if (id === pendingReqId_checkExt)
        pendingReqId_checkExt = 0;

      if (pendingRequests[id]) {
        pendingRequests[id].resolve(message);

        delete pendingRequests[id];
      }
      else
        console.warn('Unexpected message id received:', id);
    }
    else
      console.warn('Message received without id:', message);
  });

  port.onDisconnect.addListener(function () {
    console.warn('Disconnected from native messaging:', chrome.runtime.lastError);
    port = null;
    //setTimeout(connect, 4000);
    if (pendingReqId_checkExt != 0) {
      pendingRequests[pendingReqId_checkExt].reject(chrome.runtime.lastError.message);
      pendingReqId_checkExt = 0;
    }
  });
}

function sendMessageToNative(message) {
  return new Promise((resolve, reject) => {
    if (!port) connect();

    const id = ++requestId;
    pendingRequests[id] = { resolve, reject };

    if (message.action.toLowerCase() === 'checkextension')
      pendingReqId_checkExt = id;

    port.postMessage({ ...message, id });

    //reject the promise if no response received in 300 seconds
    setTimeout(() => {
      if (pendingRequests[id]) {
        reject('Timeout waiting for response');
        delete pendingRequests[id];
      }
    }, 300000);
  });
}

//listen for external messages
chrome.runtime.onMessageExternal.addListener(function (message, sender, sendResponse) {
  try {
    if (!message) return true;

    if (message.action == 'selfUpdate') {
      if (port) {
        port.disconnect();
        port = null;
      }
      chrome.runtime.sendNativeMessage('compuoffice.native.chrome', message, (response) => {
        if (response)
          sendResponse(response);
      });
      return true;
    }


    sendMessageToNative(message)
      .then(response => {
        sendResponse({ result: 'Response', response });
      })
      .catch(error => {
        sendResponse({ result: 'Error', error: error });
      });

    return true;
  }
  catch (e) {
    sendResponse({ result: 'Error', error: '~' + e.name + ': ' + e.message });
  }
});

chrome.action.onClicked.addListener(tab => {
  if (port) {
    port.disconnect();
    port = null;
  }
});

chrome.runtime.onStartup.addListener(function () {
  if (!port) connect();
});
