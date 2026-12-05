const FLOW = [
  {
    tag: "01",
    title: "Context",
    body: "Đọc memory, lọc phần liên quan, ghi session. Tool: read_memory, write_session.",
  },
  {
    tag: "02",
    title: "Thinking",
    body: "Phương án A tối đa 5 bước + hợp đồng nghiệm thu chạy được. Tool: read_file, search_code.",
  },
  {
    tag: "03",
    title: "Critic",
    body: "Kiểm schema, nguồn, và bước quá một thay đổi. Không viết lại plan.",
  },
  {
    tag: "04",
    title: "Red Team",
    body: "Công kích bằng bằng chứng. Máy phân xử, không bỏ phiếu. Tối đa 2 vòng.",
  },
  {
    tag: "05",
    title: "Security",
    body: "Chỉ chạy khi đề bài dính bảo mật. Ràng buộc đưa vào hợp đồng.",
  },
  {
    tag: "06",
    title: "Code",
    body: "Một mục hợp đồng mỗi lần. Diff nhỏ nhất. Sai kế hoạch thì PLAN_ERROR.",
  },
  {
    tag: "07",
    title: "QA",
    body: "Chạy từng tiêu chí, báo đạt/trượt kèm output thật. Kết luận phiên chỉ từ đây.",
  },
];

const MODELS = [
  {
    layer: "CONTEXT",
    key: "nvidia/nemotron-3-nano-4b",
    complete: true,
    reason: "architecture=nemotron_h, tensors=263",
  },
  {
    layer: "THINKING",
    key: "huihui-qwythos-9b-claude-mythos-5-1m-abliterated",
    complete: true,
    reason: "architecture=qwen35, tensors=442",
  },
  {
    layer: "CRITIC",
    key: "minicpm5-1b-claude-opus-fable5-v2-thinking",
    complete: true,
    reason: "architecture=llama, tensors=219",
  },
  {
    layer: "RED TEAM",
    key: "huihui-deepseek-v4.1-flash-1017-abliterated",
    complete: false,
    reason: "file patch, thiếu general.architecture",
  },
  {
    layer: "SECURITY",
    key: "parable-qwen3-4b-claude-fable-5",
    complete: true,
    reason: "architecture=qwen3, tensors=398",
  },
  {
    layer: "CODE",
    key: "parable-qwen3-4b-claude-fable-5",
    complete: true,
    reason: "fallback từ cyber-tiel imatrix không đủ",
    warn: true,
  },
  {
    layer: "QA",
    key: "huihui-deepseek-v4.1-flash-1017-abliterated",
    complete: false,
    reason: "cùng file patch DeepSeek, chưa nạp được",
  },
];

const flow = document.getElementById("flow-list");
for (const item of FLOW) {
  const li = document.createElement("li");
  li.innerHTML = `<span class="tag">${item.tag}</span><div class="body"><strong>${item.title}</strong> — ${item.body}</div>`;
  flow.appendChild(li);
}

const board = document.getElementById("model-board");
for (const model of MODELS) {
  const row = document.createElement("div");
  row.className = "model-row";
  const badgeClass = model.complete ? (model.warn ? "warn" : "ok") : "bad";
  const badgeText = model.complete ? (model.warn ? "fallback" : "đủ") : "thiếu";
  row.innerHTML = `
    <div class="layer">${model.layer}</div>
    <div class="meta"><code>${model.key}</code><br />${model.reason}</div>
    <div class="badge ${badgeClass}">${badgeText}</div>
  `;
  board.appendChild(row);
}
