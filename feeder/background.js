chrome.runtime.onInstalled.addListener((reason) => {
  fetch("http://localhost:5000/user", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: "yogesh", code: "DS1XI6R$k2oj", isSignUp: false }),
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      }
    })
    .then((data) => {
      chrome.storage.sync.set({ token: data.token }).then(() => {
        console.log("Auth Successfull!", data.token);
      });
      chrome.storage.sync.get(["token"]).then((result) => {
        return result.token;
      });
    })
    .then((msg) => {
      console.log(msg);
    });
});

async function getToken() {
  var p = new Promise(function (resolve, reject) {
    chrome.storage.sync.get(["token"], function (options) {
      resolve(options.token);
    });
  });
  const configOut = await p;
  return configOut;
}
async function tabCreated(tab) {
  const token = await getToken();
  let url = "http://localhost:5000/feeder/tab";
  let data = { tabId: tab.id, windowId: tab.windowId, index: tab.index, title: tab.title };

  console.log("sending...");
  let res = await fetch(url, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (res.ok) {
    const msg = await res.data();
    return `${data.msg.type}: ${data.msg.title}`;
  }
}
async function tabUpdated(tab) {
  const token = await getToken();
  let url = "http://localhost:5000/feeder/tab";
  let data = { tabId: tab.id, windowId: tab.windowId, index: tab.index, title: tab.title, url: tab.url };

  console.log("updating...");
  let res = await fetch(url, {
    method: "PATCH",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (res.ok) {
    const msg = await res.data();
    return `${data.msg.type}: ${data.msg.title}`;
  }
}
async function tabRemoved(tab) {
  const token = await getToken();
  let url = `http://localhost:5000/feeder/tab/${tab}`;
  // let data = { tabId: tab.id, windowId: tab.windowId, index: tab.index, title: tab.title, url: tab.url };

  console.log("deleteing...");
  let res = await fetch(url, {
    method: "Delete",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.ok) {
    const msg = await res.data();
    return `${data.msg.type}: ${data.msg.title}`;
  }
}
chrome.tabs.onCreated.addListener((tab) => {
  tabCreated(tab).then((data) => {
    console.log(data);
  });
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.status === "complete") {
    tabUpdated(tab).then((data) => {
      console.log(data);
    });
    console.log(tabId, changeInfo, tab);
  }
});

chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
  tabRemoved(tabId).then((data) => {
    console.log(data);
  });
});

chrome.tabs.onActivated.addListener((activeInfo) => {
  console.log("==============================================");
  console.log("TAB_ACTIVATED");
  console.log(activeInfo);
  console.log("==============================================");
});

// chrome.tabs.onDetached.addListener((tabId, detachInfo) => {
//   console.log("==============================================");
//   console.log("TAB_DETACHED");
//   console.log(tabId, detachInfo);
//   console.log("==============================================");
// });
// chrome.tabs.onMoved.addListener((tabId, movedInfo) => {
//   console.log("==============================================");

//   console.log("TAB_MOVED");
//   console.log(tabId, movedInfo);
//   console.log("==============================================");
// });
// chrome.tabs.onAttached.addListener((tabId, attachInfo) => {
//   console.log("==============================================");
//   console.log(tabId, attachInfo);
//   console.log("TAB_ATTACHED");
//   console.log("==============================================");
// });

// chrome.tabs.onActiveChanged.addListener((tabId, selectInfo) => {
//   console.log(tabId, selectInfo);
// });

chrome.tabs.onReplaced.addListener((addedTabId, removedTabId) => {
  console.log("==============================================");
  console.log("TAB_REPLACED");
  console.log(addedTabId, removedTabId);
  console.log("==============================================");
});
// chrome.tabs.onSelectionChanged.addListener((tabId, selectInfo) => {
//   console.log(tabId, selectInfo);
// });

// chrome.tabs.onZoomChange.addListener((ZoomChangeInfo) => {
//   console.log("==============================================");
//   console.log("TAB_ZOOMCHANGE");
//   console.log(ZoomChangeInfo);
//   console.log("==============================================");
// });
// chrome.tabs.onHighlightChanged.addListener((selectInfo) => {
//   console.log(selectInfo);
// });
// chrome.tabs.onHighlighted.addListener((selectInfo) => {
//   console.log("==============================================");
//   console.log("TAB_HIGHLIGHTED");
//   console.log(selectInfo);
//   console.log("==============================================");
// });
chrome.windows.onCreated.addListener((selectInfo) => {
  console.log("==============================================");
  console.log("WIndow Created");
  console.log(selectInfo);
  console.log("==============================================");
});
chrome.windows.onRemoved.addListener((selectInfo) => {
  console.log("==============================================");
  console.log("WIndow Closed");
  console.log(selectInfo);
  console.log("==============================================");
});
